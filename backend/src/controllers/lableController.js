
const LabelModel = require('../models/Label');

exports.list_json = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'label', orderDirection = -1 } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;
        
        const searchFilter = {};
        searchFilter["$and"] = [{ deletedAt: null }];
       
        if(query){
            searchFilter["$or"] = [];
            searchFilter["$or"].push({ label: { $regex: query, $options: 'i' } });
        }
       
        const totalCount = await LabelModel.countDocuments(searchFilter);

        const labels = await LabelModel.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(labels,totalCount,limit, pageNo );
    } catch (error) {
        return res.datatableNoRecords();
    }
}


exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const labels = await LabelModel.findById(id);
        if (!labels) return res.noRecords(); 
        const result = await labels.updateOne(req.body);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}



