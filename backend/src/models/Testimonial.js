const mongoose = require('mongoose');

const Schema = new mongoose.Schema({
    name            : { type: String, required: true}, 
    title           : { type: String, required: true}, 
    description     : { type: String, required: true}, 
    designation     : { type: String, required: true}, 
    image           : { type: String, required: true, get: (value) => `${process.env.BASEURL}/uploads/testimonial/${value}`},
    status          : { type: Number, default: 1 },
    rating          : { type: Number, default: 0 , required: true},
    deletedAt       : { type: Date, default: null},
},{
    timestamps: true,
    toObject: { getters: true },
    toJSON: { getters: true }
});

module.exports = mongoose.model('Testimonial', Schema);