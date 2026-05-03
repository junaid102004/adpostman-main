
const BlogModel = require('../models/Blog');
const { v4: uuidv4 } = require('uuid');
const Storage = require('../helpers/storage.js');
const mongoose = require('mongoose');

exports.create = async (req, res) => {
    try {
        const data = req.body;
        if (req.files?.image?.[0]?.filename) data.image = req.files?.image?.[0]?.filename;
        data.slug = uuidv4();
        data.tags = data.tags ? data.tags.split(",").map(tag => tag.trim()) : [];
        let result = await BlogModel.create(data);
        return res.successInsert(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.list_json = async (req, res) => {
    try {
        const { category_id , author_id} = req.params
        const { limit = 10, pageNo = 1, query = '', orderBy = 'createdAt', orderDirection = -1 } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        const searchFilter = {};
        searchFilter["$and"] = [{ deletedAt: null }];
        if(category_id) searchFilter["$and"].push({ category_id: category_id });
        if(author_id) searchFilter["$and"].push({ author_id: author_id });
        
        if(query){
            searchFilter["$or"] = [];
            searchFilter["$or"].push(
                { title: { $regex: query, $options: 'i' } },
                { srot_description: { $regex: query, $options: 'i' } },
            );
        }
  
        const totalCount = await BlogModel.countDocuments(searchFilter);
        const blog = await BlogModel.find(searchFilter).populate({path: "author_id", select: "author_name slug"}).populate({path: "category_id", select: "name slug"})
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });
            
        return res.pagination(blog,totalCount,limit,pageNo);

    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.list = async (req, res) => {
    try {
        const blog = await BlogModel.find({deletedAt: null});
        if (!blog.length) return res.noRecords();
        return res.success(blog);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const data = { ...req.body };
        delete data.image
        const blog = await BlogModel.findById(id);
        
        if (!blog) return res.noRecords();

        if (req.files?.image?.[0]?.filename) {
            if (blog.image) {
                await Storage.deleteFile(blog.image);
            }
            data.image = req.files.image[0].filename;
        }
        data.tags = data.tags ? data.tags.split(",").map(tag => tag.trim()) : [];
        const result = await blog.updateOne(data);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.editblog = async (req, res) => {
    try {
        const { id } = req.params;
        const isObjectId = mongoose.Types.ObjectId.isValid(id);
        const where = { deletedAt: null, $or: [{ _id: isObjectId ? id : undefined }, { slug: id }]};
      
        const blog = await BlogModel.findOne(where)
        if (!blog) return res.noRecords();
        return res.success(blog);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.getBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const isObjectId = mongoose.Types.ObjectId.isValid(id);
        const where = { deletedAt: null, $or: [{ _id: isObjectId ? id : undefined }, { slug: id }]};
      
        const blog = await BlogModel.findOne(where)
            .populate({path:"author_id",select: "name slug author_name about_author image" })
            .populate({path:"category_id",select: "name slug image" });
        if (!blog) return res.noRecords();
        return res.success(blog);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.populer_artical_list = async (req, res) => {
    try {
        const { category_id , author_id} = req.params
        const { limit = 10, pageNo = 1, query = '', orderBy = 'createdAt', orderDirection = -1 } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        const searchFilter = {};
        searchFilter["$and"] = [{ isPopuler:true,deletedAt: null }];
        if(category_id) searchFilter["$and"].push({ category_id: category_id });
        if(author_id) searchFilter["$and"].push({ author_id: author_id });
        
        if(query){
            searchFilter["$or"] = [];
            searchFilter["$or"].push(
                { title: { $regex: query, $options: 'i' } },
                { srot_description: { $regex: query, $options: 'i' } },
            );
        }

        let params = { skip, limit, order: orderBy, dir: sortOrder };
        const totalCount = await BlogModel.countDocuments(searchFilter);
        const aggregate = getBlogAggregate(searchFilter, params)
        const blogWithLabel =  await BlogModel.aggregate(aggregate);
      
        return res.pagination(blogWithLabel,totalCount,limit,pageNo);

    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

function getBlogAggregate(criteria, params) {
    return [
       
        { $lookup: { from: "users", localField: "author_id", foreignField: "_id", as: "author" } },
        { $unwind: { path: "$author", preserveNullAndEmptyArrays: true } },

        { $lookup: { from: "categories", localField: "category_id", foreignField: "_id", as: "category" } },
        { $unwind: { path: "$category", preserveNullAndEmptyArrays: true } },

        { $lookup: { from: "labels", pipeline: [], as: "labels" } }, // Fetch all labels
        {
            $addFields: {
                dynamicLabel: {
                    $filter: {
                        input: "$labels",
                        as: "label",
                        cond: {
                            $or: [
                                {
                                    $and: [
                                        { $eq: ["$$label.type", "day"] },
                                        {
                                            $gte: [
                                                "$createdAt",
                                                { $dateSubtract: { startDate: "$$NOW", unit: "day", amount: "$$label.value" } }
                                            ]
                                        }
                                    ]
                                },
                                {
                                    $and: [
                                        { $eq: ["$$label.type", "view"] },
                                        { $gt: ["$views", "$$label.value"] }
                                    ]
                                }
                            ]
                        }
                    }
                },
                isPopuler: {
                    $gt: [
                        {
                            $size: {
                                $filter: {
                                    input: "$labels",
                                    as: "label",
                                    cond: {
                                        $and: [
                                            { $eq: ["$$label.type", "view"] },
                                            { $gt: ["$views", "$$label.value"] }
                                        ]
                                    }
                                }
                            }
                        },
                        0
                    ]
                }
            }
        },
        
        {
            $project: {
                title: 1,
                sort_description: 1,
                category_id: 1,
                author_id: 1,
                "author.author_name": 1,
                "author.slug": 1,
                "category.name": 1,
                "category.slug": 1,
                dynamicLabel: 1,
                isPopuler: 1,
                image:{ $concat: [process.env.BASEURL, '/uploads/blogs/', '$image'] },
                views:1
            },
        },
        { $match: criteria },
        { $sort: { [params.order]: params.dir } },
        { $skip: params.skip },
        { $limit: Number(params.limit) },
    ];
}