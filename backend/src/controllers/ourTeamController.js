
const OurTeamModel = require('../models/OurTeam');
const Storage = require("../helpers/storage.js");



exports.create = async (req, res) => {
    try {
        let data = req.body
        if (req.files?.image?.[0]?.filename) data.image = req.files?.image?.[0]?.filename;
        const ourteam = await OurTeamModel.create(data);
        return res.successInsert(ourteam);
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
        const totalCount = await OurTeamModel.countDocuments(searchFilter);

        const ourteam = await OurTeamModel.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(ourteam,totalCount,limit, pageNo );

    } catch (error) {
        return res.datatableNoRecords();
    }
}

exports.list = async (req, res) => {
    try {
        const ourteam = await OurTeamModel.find({deletedAt:null}).sort({ ['name']: 1 });
        if (ourteam.length === 0)return res.noRecords();
        return res.success(ourteam);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.getOurteam = async (req, res) => {
    try {
        const {id} = req.params;
        const where = { deletedAt: null, ...(id ? { _id: id } : { slug }) };
        const ourteam = await OurTeamModel.findOne(where);
        if (!ourteam) {
            return res.noRecords();
        }
        return res.success(ourteam);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const ourteam = await OurTeamModel.findById(id);
      
        if (!ourteam) return res.noRecords();

        let data = req.body;
        delete data.image
        
        if (req.files?.image?.[0]?.filename){
            Storage.deleteFile(`${ourteam?.image}`);
            data.image = req.files?.image?.[0]?.filename;
        } 

        const result = await ourteam.updateOne(data);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}


