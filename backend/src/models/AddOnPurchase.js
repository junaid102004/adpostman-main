const mongoose = require('mongoose');

const AddOnScheme = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId,  ref: 'User', required: true },
    plan_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Add_on_plan', required: true },
    plan_type: { type: String, enum: ['ads', 'life']},
    plan_price: { type: Number, required: true },
    plan_duration: { type: Number },
    duration_type: { type: String, enum: ['days', 'months', 'years'], default: null },
    ads_balance: { type: Number, required: true },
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

module.exports = mongoose.model('AddOnPurchase', AddOnScheme);


