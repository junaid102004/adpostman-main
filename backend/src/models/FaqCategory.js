const mongoose = require('mongoose');

const Schema = new mongoose.Schema({
    name            : { type: String, required: true, }, 
    description     : { type: String, required: true, }, 
    is_feature      : { type: Number, default: 0 },
    status          : { type: Number, default: 1 },
    deletedAt       : { type: Date, default: null},
},{
    timestamps: true,
    toObject: { getters: true },
    toJSON: { getters: true }
});

module.exports = mongoose.model('FaqCategory', Schema);