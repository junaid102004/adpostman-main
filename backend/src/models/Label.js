
const mongoose = require('mongoose');

const { Schema } = mongoose;

const LabelSchema = new Schema({
    label           : { type: String, required: true, trim: true},
    type            : { type: String, enum: ['day', 'view'], required: true, trim: true },
    location        : { type: String, enum: ['top-left','top-right','bottom-left','bottom-right'], required: true, default:'top-left', trim: true },
    value           : { type: Number, required: true, default : 0 },
    color_code      : { type: String, required: true },
    status          : { type: Number, default: 1 },
    deletedAt       : { type: Date,default: null},
},{toObject: { getters: true }, toJSON: { getters: true }});

LabelSchema.index({ status:1}); 
LabelSchema.virtual('name').get(function () {
    return `${this.label}`.trim();
});
const Label = mongoose.model("label", LabelSchema);

module.exports = Label;
