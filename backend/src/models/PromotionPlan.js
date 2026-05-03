const mongoose = require('mongoose');

const PromotionSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, enum: ['featured', 'top', 'bump up', 'similar'], default: 'featured' },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    duration: { type: Number },
    ads_balance: {type:Number, default: 0},
    status: { type: Number, default: 1 }
}, { timestamps: true, toObject: { getters: true }, toJSON: { getters: true } });

module.exports = mongoose.model('Promotion_plan', PromotionSchema);    