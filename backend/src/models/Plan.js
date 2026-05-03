const mongoose = require('mongoose');

const planSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, enum: ['free', 'paid'], default: 'free' },
    description: { type: String, required: true },
    monthly: {
        duration: { type: Number, default: 30 },        
        price: { type: Number, default: 0 },            
        ads_balance: { type: Number, default: 0 },      
    },
    yearly: {
        duration: { type: Number, default: 365 },       
        price: { type: Number, default: 0 },            
        ads_balance: { type: Number, default: 0 },      
    },
    features: {
        type: Map,
        of: new mongoose.Schema({
            name: { type: String },
            description: { type: String},
            value: { type: Number },
        }, { _id: false })  
    },
    status: { type: Number, default: 1 }
}, { timestamps: true, toObject: { getters: true }, toJSON: { getters: true } });

module.exports = mongoose.model('Plan', planSchema);    