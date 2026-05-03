const mongoose = require("mongoose");

const PaymentSchema = new mongoose.Schema({
    user_id: { type: mongoose.Schema.Types.ObjectId, required: true },
    entity_type: { type: String,  enum: ["membership_plan", "add_on_plan", "promotion_plan"] ,required: true }, // e.g., 'plan', 'course', 'membership', etc.
    entity_id: { type: mongoose.Schema.Types.ObjectId, required: true }, // ID of the plan/course/etc.
    razorpay_order_id: { type: String, required: true, unique: true },
    razorpay_payment_id: { type: String },
    payment_status: { type: String, enum: ["pending", "success", "failed"], default: "pending" },
    amount: { type: Number, required: true },
    payment_date: { type: Date },
});

const Payment = mongoose.model("Payment", PaymentSchema);
module.exports = Payment;
