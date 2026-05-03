const mongoose = require('mongoose');

const Schema = new mongoose.Schema({
    name            : { type: String, required: true}, 
    image           : { type: String, required: true, get: (value) => `${process.env.BASEURL}/uploads/sponsor/${value}`},
    status          : { type: Number, default: 1 },
    deletedAt       : { type: Date, default: null},
},{
    timestamps: true,
    toObject: { getters: true },
    toJSON: { getters: true }
});

module.exports = mongoose.model('Sponsor', Schema);