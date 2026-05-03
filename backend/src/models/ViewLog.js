const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ViewLogSchema = new Schema({
    reference_id: { type: Schema.Types.ObjectId, required: true }, // Stores the ID of the advertisement, banner, or business
    type: { 
        type: String, 
        enum: ["advertisement", "blog", "business"], 
        required: true 
    }, // Type of view
    user_id: { type: Schema.Types.ObjectId, ref: "User", default: null }, // Null if guest
    ip_address: { type: String, required: true }, // Store IP for guests
    viewedAt: { type: Date, default: Date.now }
});


ViewLogSchema.index({ reference_id: 1 }); 
const ViewLog = mongoose.model("ViewLog", ViewLogSchema);

module.exports = ViewLog;
