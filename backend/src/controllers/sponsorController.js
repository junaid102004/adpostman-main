
const SponsorModel = require('../models/Sponsor');
const Storage = require("../helpers/storage.js");


exports.create = async (req, res) => {
    try {
        let data = req.body
        if (req.files?.image?.[0]?.filename) data.image = req.files?.image?.[0]?.filename;
       
        const sponsor = await SponsorModel.create(data);
        return res.successInsert(sponsor);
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
            );
        }
        // Fetch the total count
        const totalCount = await SponsorModel.countDocuments(searchFilter);

        const sponsor = await SponsorModel.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(sponsor,totalCount,limit, pageNo );

    } catch (error) {
        return res.datatableNoRecords();
    }
}

exports.list = async (req, res) => {
    try {
        const sponsor = await SponsorModel.find({deletedAt:null}).sort({ ['name']: 1 });
        if (sponsor.length === 0)return res.noRecords();
        return res.success(sponsor);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.getSponsor = async (req, res) => {
    try {
        const {id} = req.params;
        const where = { deletedAt: null, ...(id ? { _id: id } : { slug }) };
        const sponsor = await SponsorModel.findOne(where);
        if (!sponsor) {
            return res.noRecords();
        }
        return res.success(sponsor);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const sponsor = await SponsorModel.findById(id);
      
        if (!sponsor) return res.noRecords();

        let data = req.body;
        delete data.image
        // console.log(data)
        if (req.files?.image?.[0]?.filename){
            Storage.deleteFile(`${sponsor?.image}`);
            data.image = req.files?.image?.[0]?.filename;
        } 

        const result = await sponsor.updateOne(data);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}


