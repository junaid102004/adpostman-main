const mongoose = require('mongoose');

const AddOnSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, enum: ['ads', 'life'], default: 'ads' },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    duration: { type: Number },
    duration_type: { type: String,default: 'days' },
    ads_balance: {type:Number, default: 0},
    status: { type: Number, default: 1 }
}, { timestamps: true, toObject: { getters: true }, toJSON: { getters: true } });

module.exports = mongoose.model('Add_on_plan', AddOnSchema);    