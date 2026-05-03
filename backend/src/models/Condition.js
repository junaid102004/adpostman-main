
const mongoose = require('mongoose');

const { Schema } = mongoose;

const ConditionSchema = new Schema({
    name            : { type: String, required: true, trim: true},
    status          : { type: Number, default: 1 },
    condition_type  : { type: Number, default: 1 }, // 1=>Advertisemtn , 2 =>  Business
    deletedAt       : { type: Date,default: null},
},{toObject: { getters: true }, toJSON: { getters: true }});

ConditionSchema.index({ status:1}); 
const Condition = mongoose.model("Condition", ConditionSchema);

module.exports = Condition;

