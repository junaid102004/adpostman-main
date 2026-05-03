
const mongoose = require('mongoose');

const { Schema } = mongoose;

const AdLabelSchema = new Schema({
    name            : { type: String, required: true, trim: true},
    status          : { type: Number, default: 1 },
    label_type      : { type: Number, default: 1 }, // 1=>Advertisemtn , 2 =>  Business
    deletedAt       : { type: Date,default: null},
},{toObject: { getters: true }, toJSON: { getters: true }});

AdLabelSchema.index({ status:1}); 
const AdLabel = mongoose.model("adLabel", AdLabelSchema);

module.exports = AdLabel;

