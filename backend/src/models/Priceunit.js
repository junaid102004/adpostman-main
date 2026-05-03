
const mongoose = require('mongoose');

const { Schema } = mongoose;

const PriceunitSchema = new Schema({
    name            : { type: String, required: true, trim: true},
    status          : { type: Number, default: 1 },
    deletedAt       : { type: Date,default: null},
},{toObject: { getters: true }, toJSON: { getters: true }});

PriceunitSchema.index({ status:1}); 
const Priceunit = mongoose.model("Priceunit", PriceunitSchema);

module.exports = Priceunit;

