
const Category = require('../models/Category');
const Storage = require("../helpers/storage.js");

exports.create = async (req, res) => {
    try {
        let data = req.body
        if (req.files?.image?.[0]?.filename) data.image = req.files?.image?.[0]?.filename;
        if (req.files?.banner?.[0]?.filename) data.banner = req.files?.banner?.[0]?.filename;
        const category = new Category(data);
        await category.save();
        return res.successInsert(category);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.list = async (req, res) => {
    try {
        const { parent } = req.query
        const { parent_id } = req.params
        const criteria = {};
        criteria["$and"] = [{  status: 1 ,deletedAt: null}];
        
        if(parent === true) criteria["$and"].push({parent: null})
        if(parent_id) criteria["$and"].push({parent: parent_id})

        const category = await Category.find(criteria);

        if (!category.length) {
            return res.noRecords();
        }
        return res.success(category);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.list_json = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'createdAt', orderDirection = -1, populer , parent, subcategory } = req.query;
              
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;
  
        const searchFilter = {};
        searchFilter["$and"] = [{ deletedAt: null }];
        if(query){
            searchFilter["$or"] = [];
            searchFilter["$or"].push(
                { name: { $regex: query, $options: 'i' } },
                { description: { $regex: query, $options: 'i' } }
            );
        }
       
        if(subcategory === 'true'){
            searchFilter["$and"].push({parent:{$ne:null}})
        }
        if(parent === 'true'){
            searchFilter["$and"].push({parent: null})
        }else if(parent){
            searchFilter["$and"].push({ parent: parent});
        }

        let params = { skip, order: orderBy, dir: sortOrder, limit : limit };
        
        const categoryAggregate = getCategoryAggregate(searchFilter, params);
        const categories = await Category.aggregate(categoryAggregate);
        
        if (!categories || categories.length === 0) return res.noRecords();

        if(populer)  return res.success(categories);

        const totalCount = await Category.countDocuments(searchFilter);

        return res.pagination(categories,totalCount,limit,pageNo);
      
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.edit = async (req, res) => {
    try {
        const { slug ,id} = req.params;
        const where = { deletedAt: null, ...(id ? { _id: id } : { slug }) };
        const category = await Category.findOne(where);
        if (!category) {
            return res.noRecords();
        }
        return res.success(category);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.update = async (req, res) => {
    try {
       
        let record = await Category.findById(req.params.id);
        if (!record) return res.noRecords();

        let data = req.body;
        delete data.image
        delete data.banner
        
        if (req.files?.image?.[0]?.filename){
            Storage.deleteFile(`${record?.image}`);
            data.image = req.files?.image?.[0]?.filename;
        } 
        if (req.files?.banner?.[0]?.filename){
            Storage.deleteFile(`${record?.banner}`);
            data.banner = req.files?.banner?.[0]?.filename;
        } 
       
        const category = await Category.findByIdAndUpdate(req.params.id, data, {
            new: true,
        });

    
        return res.successUpdate(category);
    } catch (error) {
       
        return res.someThingWentWrong(error);
    }
}

exports.catgoryTree = async (req, res) => {
    try {
        const category = await Category.getCategoryTree({deletedAt: null});
        
        if (!category.length) {
            return res.noRecords();
        }


        console.log(category);
        
        return res.success(category);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.detail = async (req, res) => {
    try {
        const { slug ,id} = req.params;
        const where = { deletedAt: null, ...(id ? { _id: id } : { slug }) };
        const category = await Category.findOne(where).populate("parent").populate("ancestors");

        if (!category) {
            return res.noRecords();
        }
        return res.success(category);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

function getCategoryAggregate(criteria, params) {
    return [
        { $match: criteria }, 
        { 
            $lookup: {
                from: "categories",
                let: { subCategoryId: "$parent" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$_id", "$$subCategoryId"] } } },
                    { 
                        $lookup: {
                            from: "categories",
                            let: { parentCategoryId: "$parent" },
                            pipeline: [
                                { $match: { $expr: { $eq: ["$_id", "$$parentCategoryId"] } } },
                                { $project: { _id: 1, name: 1 } }
                            ],
                            as: "superCategory"
                        }
                    },
                    { $project: { _id: 1, name: 1, superCategory:{ $arrayElemAt: ["$superCategory", 0] } } }
                ],
                as: "parentCategory"
            }
        },
        {
            $lookup: {
                from: "advertisements",
                let: { categoryId: "$_id" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$category_id", "$$categoryId"] } } },
                    { $project: { _id: 0 ,category_id: 1 } },
                ],
                as: "advertisements"
            }
        },
        {
            $project: {
                _id: 1,
                id:1, 
                name:1, 
                parent:{ $arrayElemAt: ["$parentCategory", 0] }, 
                description:1, 
                meta_keyword:1, 
                meta_title:1, 
                meta_description:1, 
                image: {
                    $concat: [process.env.BASEURL,"/uploads/category/", "$image"]
                },
                sort_order:1, 
                status:1, 
                is_feature:1,
                slug:1,
                banner:1,
                advertisementCount: { $size: "$advertisements" },
            }
        },
        {
            $sort: {
                [params.order]: params.dir, 
            }
        },
        { 
            $skip: params.skip 
        },
        { 
            $limit: params.limit 
        },
    ];
}

