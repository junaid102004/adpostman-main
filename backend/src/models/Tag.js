
const mongoose = require('mongoose');

const { Schema } = mongoose;

const TagSchema = new Schema({
    name            : { type: String, required: true, trim: true},
    status          : { type: Number, default: 1 },
    deletedAt       : { type: Date,default: null},
},{toObject: { getters: true }, toJSON: { getters: true }});

TagSchema.index({ status:1}); 
const Tag = mongoose.model("tag", TagSchema);

module.exports = Tag;
