
const NewsletterModel = require('../models/Newsletter');

exports.create = async (req, res) => {
    try {
        const newsletter = await NewsletterModel.create(req.body);
        return res.successInsert(newsletter);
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
                { email: { $regex: query, $options: 'i' } },
            );
        }

        const totalCount = await NewsletterModel.countDocuments(searchFilter);

        const newsletter = await NewsletterModel.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(newsletter,totalCount,limit, pageNo );
    } catch (error) {
        return res.datatableNoRecords();
    }
}

exports.list = async (req, res) => {
    try {
        const newsletter = await NewsletterModel.find({deletedAt:null}).sort({ ['email']: 1 });
        if (newsletter.length === 0)return res.noRecords();
        return res.success(newsletter);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}



