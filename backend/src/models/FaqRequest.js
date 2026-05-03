const mongoose = require('mongoose');

const Schema = new mongoose.Schema({
    email           : { type: String, required: true },
    question        : { type: String, required: true },
    register_date   : { type: Date, default: () => new Date() },
    deletedAt       : { type: Date, default: null},
}, {
    timestamps: true,
    toObject: { getters: true },
    toJSON: { getters: true }
});


module.exports = mongoose.model('FaqRequest', Schema);