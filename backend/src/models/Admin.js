const mongoose = require('mongoose');
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const Permission = require('../models/RolePermission');
const AdminPermission = require('../models/AdminPermission');


const { Schema } = mongoose;

const AdminSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    firstName: { type: String, default: "" },
    lastName: { type: String, default: ""  },
    roleId: { type: Schema.Types.ObjectId, ref: 'Role',trim: true,default:null },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    mobile: {
        type: String,
        required: true,
        unique: true,
        minlength: 10,
        maxlength: 10
    },
    password: {
        type: String,
    },
    image: {
        type: String,
        default: "user/avatar.png",
        get: (value) => `${process.env.BASEURL}/uploads/profile/${value}`
    },
    device_token: {
        type: String,
        default: null
    },
    device_id: {
        type: String,
        default: null
    },
    status          : { type: Number, default: 1 },
    deletedAt       : {type: Date,default: null},
}, {
    timestamps: true,
    toObject: { getters: true },
    toJSON: { getters: true }   
});

AdminSchema.methods.getToken = function () {
    return jwt.sign({ subject: this._id }, process.env.ENCRYPTION_KEY_ADMIN);
};

AdminSchema.methods.checkPassword = function (password) {
    return bcrypt.compareSync(password, this.password)
};

AdminSchema.post('save', async function (doc, next) {
    try {
       
        if (doc.roleId) {
                const permissionData = await Permission.find({roleId:doc.roleId});
               
                // Assign the permissions to the admin (if you have an AdminPermission model)
                const permission = permissionData.map(val => ({
                    userId: doc._id,
                    all: val.all,
                    module: val.module,
                    can_add: val.can_add,
                    can_edit: val.can_edit,
                    can_delete: val.can_delete,
                    can_view: val.can_view,
                    can_export: val.can_export,
                    can_import: val.can_import,
                }));

                await AdminPermission.insertMany(permission);
        }
        next();
    } catch (error) {
        next(error);
    }
});

AdminSchema.index({ roleId: 1 }); 
AdminSchema.index({ deletedAt: 1, mobile: 1 }); 


module.exports = mongoose.model('Admin', AdminSchema);