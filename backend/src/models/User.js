const mongoose = require('mongoose');
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const { Schema } = mongoose;
const UserSchema = new Schema({
    slug: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, required: true },
    dateOfBirth: { type: Date, default: null },
    gender: { type: String, enum: ['Male', 'Female', 'Other', ''], default: '' },
    mobile: { type: String, default: null },
    whatsapp_number: { type: String, default: "" },
    enable_whatsapp: { type: Boolean, default: false },
    profile: { type: String, get: (value) => `${process.env.BASEURL}/uploads/customer/${value}`  },
    country_id: { type: mongoose.Schema.Types.Number, ref: 'Country' },
    referCode: { type: String, trim: true, default: '' },
    friendCode: { type: String, trim: true, default: '' },
    social_profile: {
        website: { type: String, default: '' },
        facebook: { type: String, default: '' },
        linkedin: { type: String, default: '' },
        instagram: { type: String, default: '' },
        youtube: { type: String, default: '' },
        X: { type: String, default: '' },
    },
    about: { type: String, default: '' },
    address: { type: String, trim: true, default: "" },
    zip: { type: String, trim: true, default: "" },
    lat: { type: String, trim: true, default: "" },
    long: { type: String, trim: true, default: "" },
    status: { type: Number, default: 1 },
    socketId: { type: String, default: null },
    isOnline: { type: Number, default: 0 },
    deletedAt: { type: Date, default: null },
}, {
    timestamps: true,
    toObject: { getters: true },
    toJSON: { getters: true }
});

UserSchema.index({ country_id: 1 });
UserSchema.index({ deletedAt: 1, mobile: 1 });

// UserSchema.virtual('name').get(function () {
//     return `${this.firstName} ${this.lastName}`.trim();
// });
 
UserSchema.methods.getToken = function () {
    return jwt.sign({ subject: this._id }, process.env.ENCRYPTION_KEY_ADMIN, { expiresIn: '2d' });
};

UserSchema.methods.checkPassword = function (password) {
    return bcrypt.compareSync(password, this.password)
};


module.exports = mongoose.model('User', UserSchema);