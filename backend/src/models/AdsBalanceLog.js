// models/AdsBalanceLog.js
const mongoose = require('mongoose');

const AdsBalanceLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  plan_type:{ type: String },
  planPurchaseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'PlanPurchase', 
    required: true,
  },
  price:{ type: String },
  previousBalance: {
    type: Number,
    default: 0
  },
  previousExpireDate: {
    type: Number,
    default: null
  },
  newExpireDate: {
    type: Date,
    default: null
  },
  newBalance: {
    type: Number,
    default: 0
  },
  change: {
    type: Number,
    default: 0
  },
  reason: {
    type: String,
    default: 'Advertisement created',
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('AdsBalanceLog', AdsBalanceLogSchema);