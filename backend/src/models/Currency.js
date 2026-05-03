
const mongoose = require('mongoose');

const { Schema } = mongoose;

const CurrencySchema = new Schema({
    name            : { type: String, required: true, trim: true},
    status          : { type: Number, default: 1 },
    deletedAt       : { type: Date,default: null},
},{toObject: { getters: true }, toJSON: { getters: true }});

CurrencySchema.index({ status:1}); 
const Currency = mongoose.model("Currency", CurrencySchema);

module.exports = Currency;

