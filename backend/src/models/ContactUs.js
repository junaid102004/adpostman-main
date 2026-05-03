const mongoose = require('mongoose');

const Schema = new mongoose.Schema({
    type: {
        type: Number,
        default: 1,
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
    },
    mobile: {
        type: String,
        required: true,
        minlength: 10,
        maxlength: 10
    },
    country_code: {
        type: String,
        required: true,
        minlength: 1
    },
    subject: {
        type: String,
        required: true,
        trim: true
    },
    message: {
        type: String,
        required: true,
        trim: true
    },
    deletedAt: { type: Date, default: null },
}, {
    timestamps: true,
});

module.exports = mongoose.model('ContactUs', Schema);
