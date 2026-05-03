const mongoose = require('mongoose');

const planPurchaseScheme = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId,  ref: 'User', required: true },
    plan_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan', required: true },
    plan_type: { type: String, enum: ['free', 'paid'],  default: 'free' },
    plan_price: { type: Number, required: true },
    plan_duration: { type: Number, required: true },
    duration_type: { type: String, enum: ['Month', 'Year'],  default: 'Month' },
    ads_balance: { type: Number, required: true },
    features: {
        type: Map,
        of: new mongoose.Schema({
            name: { type: String },
            value: { type: Number },
        }, { _id: false })
    },
    purchase_date: { type: Date, default:null },  
    expiry_date: { type: Date, default:null },
    status: { type: Number, default: 0 } // -1: expired  ,0: pending, 1: active,2: feature  
}, {timestamps: true, toObject: {getters: true}, toJSON: {getters: true}});

module.exports = mongoose.model('PlanPurchase', planPurchaseScheme);


