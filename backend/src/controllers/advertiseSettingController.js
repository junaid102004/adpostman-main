
const AdLabelModel = require('../models/AdLabel')
const CurrencyModel = require('../models/Currency')
const PriceunitModel = require('../models/Priceunit')
const TagModel = require('../models/Tag')
const ConditionModel = require('../models/Condition')

exports.Adlabelcreate = async (req, res) => {
    try {
        const result = await AdLabelModel.create(req.body);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.Adlabellist_json = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'name', orderDirection = -1, label_type } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;
        
        const searchFilter = {};
        searchFilter["$and"] = [{ deletedAt: null }];
       
        if(query){
            searchFilter["$or"] = [];
            searchFilter["$or"].push({ name: { $regex: query, $options: 'i' } });
        }
        if (label_type) {
            searchFilter["label_type"] = Number(label_type);  // Ensure it's a number
        }
       
        const totalCount = await AdLabelModel.countDocuments(searchFilter);

        const labels = await AdLabelModel.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(labels,totalCount,limit, pageNo );
    } catch (error) {
        return res.datatableNoRecords();
    }
}

exports.Adlabelupdate = async (req, res) => {
    try {
        const { id } = req.params;
        const adlabels = await AdLabelModel.findById(id);
        if (!adlabels) return res.noRecords(); 
        const result = await adlabels.updateOne(req.body);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

// ---------------------TEST---------------------- //
exports.Currencycreate = async (req, res) => {
    try {
        const result = await CurrencyModel.create(req.body);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.Currencylist_json = async (req, res) => {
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
       
        const totalCount = await CurrencyModel.countDocuments(searchFilter);

        const currency = await CurrencyModel.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(currency,totalCount,limit, pageNo );
    } catch (error) {
        return res.datatableNoRecords();
    }
}

exports.Currencyupdate = async (req, res) => {
    try {
        const { id } = req.params;
        const currency = await CurrencyModel.findById(id);
        if (!currency) return res.noRecords(); 
        const result = await currency.updateOne(req.body);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}
// ---------------------TEST---------------------- //

exports.PriceUnitcreate = async (req, res) => {
    try {
        const result = await PriceunitModel.create(req.body);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.PriceUnitlist_json = async (req, res) => {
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
       
        const totalCount = await PriceunitModel.countDocuments(searchFilter);

        const result = await PriceunitModel.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(result,totalCount,limit, pageNo );
    } catch (error) {
        return res.datatableNoRecords();
    }
}

exports.PriceUnitupdate = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await PriceunitModel.findById(id);
        if (!result) return res.noRecords(); 
        const response = await result.updateOne(req.body);
        return res.successUpdate(response);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}
// ---------------------TEST---------------------- //

exports.Tagcreate = async (req, res) => {
    try {
        const result = await TagModel.create(req.body);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.Taglist_json = async (req, res) => {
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
       
        const totalCount = await TagModel.countDocuments(searchFilter);

        const result = await TagModel.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(result,totalCount,limit, pageNo );
    } catch (error) {
        return res.datatableNoRecords();
    }
}

exports.Tagupdate = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await TagModel.findById(id);
        if (!result) return res.noRecords(); 
        const response = await result.updateOne(req.body);
        return res.successUpdate(response);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}
// ---------------------TEST---------------------- //

exports.Conditioncreate = async (req, res) => {
    try {
        const result = await ConditionModel.create(req.body);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.Conditionlist_json = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'name', orderDirection = -1,condition_type } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;
        
        const searchFilter = {};
        searchFilter["$and"] = [{ deletedAt: null }];
       
        if(query){
            searchFilter["$or"] = [];
            searchFilter["$or"].push({ name: { $regex: query, $options: 'i' } });
        }
       
        if (condition_type) {
            searchFilter["condition_type"] = Number(condition_type);  // Ensure it's a number
        }

        const totalCount = await ConditionModel.countDocuments(searchFilter);

        const result = await ConditionModel.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(result,totalCount,limit, pageNo );
    } catch (error) {
        return res.datatableNoRecords();
    }
}

exports.Conditionupdate = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await ConditionModel.findById(id);
        if (!result) return res.noRecords(); 
        const response = await result.updateOne(req.body);
        return res.successUpdate(response);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}
// ---------------------TEST---------------------- //

exports.getAllOption = async (req, res) => {
    try {
 
        const [adlabel, currency, priceunit, tag, condition] = await Promise.all([
            AdLabelModel.find({ status: 1, deletedAt: null }),
            CurrencyModel.find({ status: 1, deletedAt: null }),
            PriceunitModel.find({ status: 1, deletedAt: null }),
            TagModel.find({ status: 1, deletedAt: null }),
            ConditionModel.find({ status: 1, deletedAt: null }),
        ]);
        // console.log(adlabel)
        const result = { adlabel, currency, priceunit, tag, condition };
        return res.success(result);
    } catch (error) {
        return res.datatableNoRecords();
    }
}
