
const BlogauthorModel = require('../models/Blogauthor');
const { v4: uuidv4 } = require('uuid');
const Storage = require('../helpers/storage.js');
const mongoose = require('mongoose');

exports.create = async (req, res) => {
    try {
        const data = req.body;
       
        if (req.files?.image?.[0]?.filename) data.image = req.files?.image?.[0]?.filename;
        data.slug = uuidv4();
        let result = await BlogauthorModel.create(data);
        return res.successInsert(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.list_json = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'createdAt', orderDirection = -1 } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        const searchFilter = {};
        searchFilter["$or"] = [];
        searchFilter["$and"] = [{ deletedAt: null }];

        if(query){
            searchFilter["$or"].push(
                { auther_name: { $regex: query, $options: 'i' } },
                { description: { $regex: query, $options: 'i' } },
            );
        }
  
        const totalCount = await BlogauthorModel.countDocuments(searchFilter);
        // Fetch banners with pagination, sorting, and filtering
        const blogauthor = await BlogauthorModel.find(searchFilter).populate('designation_id').populate('business_id')
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });
            
        return res.pagination(blogauthor,totalCount,limit,pageNo);

    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.list = async (req, res) => {
    try {
        const blogauthor = await BlogauthorModel.find({deletedAt: null});
        if (!blogauthor.length) return res.noRecords();
        return res.success(blogauthor);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}
exports.edit = async (req, res) => {
    try {
        const { id } = req.params;
        const isObjectId = mongoose.Types.ObjectId.isValid(id);
        const query = isObjectId ? { _id: id } : { slug: id };
        const blogauthor = await BlogauthorModel.findOne(query);
        if (!blogauthor) return res.noRecords();
        return res.success(blogauthor);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const data = { ...req.body };
        delete data.image

        const blogauthor = await BlogauthorModel.findById(id);
        if (!blogauthor) return res.noRecords();

        if (req.files?.image?.[0]?.filename) {
            if (blogauthor.image) {
                await Storage.deleteFile(blogauthor.image);
            }
            data.image = req.files.image[0].filename;
        }

        const result = await blogauthor.updateOne(data);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.getBlogauthor = async (req, res) => {
    try {
        const { id } = req.params;
        const isObjectId = mongoose.Types.ObjectId.isValid(id);
        const query = isObjectId ? { _id: id } : { slug: id };
        const blogauthor = await BlogauthorModel.findOne(query).populate('designation_id').populate('business_id');
        if (!blogauthor) return res.noRecords();
        return res.success(blogauthor);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}
