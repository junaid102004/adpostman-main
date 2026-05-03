
const FaqCategoryModel = require('../models/FaqCategory');

exports.create = async (req, res) => {
    try {
        const faqCategory = await FaqCategoryModel.create(req.body);
        return res.successInsert(faqCategory);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.list_json = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'name', orderDirection = -1 } = req.query;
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
        // Fetch the total count
        const totalCount = await FaqCategoryModel.countDocuments(searchFilter);

        // Fetch banners with pagination, sorting, and filtering
        const faqCategory = await FaqCategoryModel.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(faqCategory,totalCount,limit, pageNo );

    } catch (error) {
        return res.datatableNoRecords();
    }
}

exports.list = async (req, res) => {
    try {
        const faqCategory = await FaqCategoryModel.find({deletedAt:null}).sort({ ['name']: 1 });
        if (faqCategory.length === 0)return res.noRecords();
        return res.success(faqCategory);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.getFaqCategory = async (req, res) => {
    try {
        const { slug ,id} = req.params;
        const where = { deletedAt: null, ...(id ? { _id: id } : { slug }) };
        const faqCategory = await FaqCategoryModel.findOne(where);
        if (!faqCategory) {
            return res.noRecords();
        }
        return res.success(faqCategory);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const faqCategory = await FaqCategoryModel.findById(id);
        if (!faqCategory) return res.noRecords();
        const result = await faqCategory.updateOne(req.body);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}


