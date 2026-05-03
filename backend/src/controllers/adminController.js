
const AdminModel = require('../models/Admin');
const AdminPermissionModel = require('../models/AdminPermission');
const bcrypt = require('bcrypt');
const language = require('../languages/english');
const mongodb = require('mongodb');
const Storage = require('../helpers/storage.js');

exports.create = async (req, res) => {
    try {
        const data = req.body;
        data.name = data?.firstName+" "+data?.lastName
        data.password =  await bcrypt.hash(data.password, 10);
        if (req.files?.image?.[0]?.filename) {
            data.image = req.files?.image?.[0]?.filename;
        }   
       
        const result = new AdminModel(data);
        await result.save();
        // let result = await AdminModel.create(data);
        return res.successInsert(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.list_json = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'name', orderDirection = -1 } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        // Construct a search filter
        const searchFilter = query ? {
            $or: [
                { firstName: { $regex: query, $options: 'i' } },
                { lastName: { $regex: query, $options: 'i' } },
                { email: { $regex: query, $options: 'i' } },
                { mobile: { $regex: query, $options: 'i' } },
                { $expr: { $regexMatch: { input: { $concat: ['$firstName', ' ', '$lastName'] }, regex: query, options: 'i' } } }
            ]
        } : {};

        searchFilter.$and = [
            { roleId: { $ne: null } },
        ];

        // Fetch the total count
        const totalCount = await AdminModel.countDocuments(searchFilter);

        // Fetch banners with pagination, sorting, and filtering
        const user = await AdminModel.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder }).populate('roleId', 'name');
        
        return res.pagination(user,totalCount,limit,pageNo);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.update = async (req, res) => {
    try {
      
        let record = await AdminModel.findById(req.params.id);
        if (!record) return res.noRecords();

        let data = req.body;
        delete data.password;
        delete data.image;
        data.name = data?.firstName+" "+data?.lastName||""
       
        if (req.files?.image?.[0]?.filename){
           
            Storage.deleteFile(`${record?.image}`);
            data.image = req.files?.image?.[0]?.filename;
        } 
        if (req.body?.password) data.password = await bcrypt.hash(data.password, 10);

        const result = await record.updateOne(data);

        return res.successUpdate(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.getUser = async (req, res) => {
    try {
        const { id } = req.params;
        const query = { _id: id } 
     
        const user = await AdminModel.findOne(query);
       
        if (!user) {
            return res.noRecords();
        }
        return res.success(user);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.subadminPermission = async (req, res) => {
    try {
        let where = { userId: new mongodb.ObjectId(req.params.id) };
        // console.log(where)
        const adminPermission = await AdminPermissionModel.find(where);


        if (adminPermission.length === 0) {
            return res.noRecords(); // Assuming this method sends an appropriate "no records" response
        }
       
        const modifiedAdminPermission = adminPermission.reduce((acc, item) => {
            acc[item.module] = item;
            return acc;
        }, {});
   
        return res.success(modifiedAdminPermission);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.updateSubadminPermission = async (req, res) => {
    try {
        const { id } = req.params;
        const { module, permissions } = req.body;
      
        const where = { userId: new mongodb.ObjectId(id), module };
        let adminPermission = await AdminPermissionModel.findOne(where);
        if (adminPermission) {
            adminPermission = await AdminPermissionModel.updateOne(
                where,
                {
                    $set: {
                        all: permissions.all,
                        can_add: permissions.can_add,
                        can_edit: permissions.can_edit,
                        can_delete: permissions.can_delete,
                        can_view: permissions.can_view,
                        can_export: permissions.can_export,
                        can_import: permissions.can_import,
                    },
                },
                { new: true }
            );
        } else {
            const newPermission = new AdminPermissionModel({
                userId: id,
                module,
                ...permissions,
            });
            adminPermission = await newPermission.save();
        }
      
      return res.successUpdate(adminPermission,language.PERMISSION_UPDATEDED_SUCCESSFULLY);
    } catch (error) {
       
        return res.someThingWentWrong(error);
    }
}

