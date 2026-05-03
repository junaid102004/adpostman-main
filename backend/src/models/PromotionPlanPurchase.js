const mongoose = require('mongoose');

const PromotionPlanScheme = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId,  ref: 'User', required: true },
    advertisement_id: {type: mongoose.Schema.Types.ObjectId, ref: 'Advertisement', required:true},
    plan_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Promotion_plan', required: true },
    plan_price: { type: Number, required: true },
    plan_duration: { type: Number },
    plan_type: { type: String, enum: ['featured', 'top', 'bump up', 'similar'], default: 'featured' },
    features: {
        type: Map,
        of: new mongoose.Schema({
            name: { type: String },
            value: { type: Number },
        }, { _id: false })
    },
    purchase_date: { type: Date, required: true },
    expiry_date: { type: Date, required: true },
    status: { type: Number, default: 0 } // -1: expired  ,0: pending, 1: active,2: feature  
}, {timestamps: true, toObject: {getters: true}, toJSON: {getters: true}});

module.exports = mongoose.model('PromotionPlanPurchase', PromotionPlanScheme);


