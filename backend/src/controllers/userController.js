
const UserModel = require('../models/User');
const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');
const Storage = require("../helpers/storage.js");


const { getUserWithUnreadmsg } = require("../helpers/helper")

exports.create = async (req, res) => {
    try {
      
        const data = req.body;
      
        if (req.files?.profile?.[0]?.filename) {
            data.profile = req.files?.profile?.[0]?.filename;
        }   

        data.slug = uuidv4()
        data.password =  await bcrypt.hash(data.password, 10);
        let result = await UserModel.create(data);
        return res.successInsert(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.list_json = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'firstName', orderDirection = -1 } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        const searchFilter = {};
        searchFilter["$and"] = [{ deletedAt: null }];

        if(query){
            
            searchFilter["$or"] = [];
            searchFilter["$or"].push(
                { name: { $regex: query, $options: 'i' } },
                { email: { $regex: query, $options: 'i' } },
                { mobile: { $regex: query, $options: 'i' } },
                // { $expr: { $regexMatch: { input: { $concat: ['$firstName', ' ', '$lastName'] }, regex: query, options: 'i' } } }
            );
        }
  
        const totalCount = await UserModel.countDocuments(searchFilter);
        // Fetch banners with pagination, sorting, and filtering
        const user = await UserModel.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });
            
        return res.pagination(user,totalCount,limit,pageNo);

    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.list = async (req, res) => {
    try {
        const users = await UserModel.find({deletedAt: null});
      
        if (!users.length) return res.noRecords();
        return res.success(users);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.list_WithUnreadmessge = async (req, res) => {
    try {
        const users = await getUserWithUnreadmsg()
        if (!users.length) return res.noRecords();
        return res.success(users);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.update = async (req, res) => {
    try {
        let record = await UserModel.findById(req.params.id);
        if (!record) return res.noRecords();
        let data = req.body;
        delete data.profile;
    
        if (req.files?.profile?.[0]?.filename){
            Storage.deleteFile(`${record?.profile}`);
            data.profile = req.files?.profile?.[0]?.filename;
        } 
        if (data?.password){
            data.password = await bcrypt.hash(data?.password, 10);
        }else{
            delete data.password;
        }
        
        const result = await record.updateOne(data);
        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.getUser = async (req, res) => {
    try {
        const { id, slug } = req.params;
        const where = { deletedAt: null, ...(id ? { _id: id } : { slug }) };
        const user = await UserModel.findOne(where);
        if (!user) return res.noRecords();
        return res.success(user);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}
