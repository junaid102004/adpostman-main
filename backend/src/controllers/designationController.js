
const DesignationModel = require('../models/Designation');

exports.create = async (req, res) => {
    try {
        const designation = await DesignationModel.create(req.body);
        return res.successInsert(designation);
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
            searchFilter["$or"].push({ name: { $regex: query, $options: 'i' } });
        }

        const totalCount = await DesignationModel.countDocuments(searchFilter);
        // Fetch banners with pagination, sorting, and filtering
        const designation = await DesignationModel.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(designation,totalCount,limit, pageNo );

    } catch (error) {
        return res.datatableNoRecords();
    }
}

exports.list = async (req, res) => {
    try {
        const designation = await DesignationModel.find({deletedAt:null}).sort({ ['name']: 1 });
        if (designation.length === 0) {
            return res.noRecords(); // Assuming this method sends an appropriate "no records" response
        }
        return res.success(designation);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.getDesignation = async (req, res) => {
    try {

        const { slug ,id} = req.params;
        const where = { deletedAt: null, ...(id ? { _id: id } : { slug }) };
        const designation = await DesignationModel.findOne(where);
        
        if (!designation) {
            return res.noRecords();
        }
        return res.success(designation);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const designation = await DesignationModel.findById(id);
        if (!designation) {
            return res.noRecords();
        }

        let data = req.getBody(['name', 'status']);
        const result = await designation.updateOne(data);

      return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}



