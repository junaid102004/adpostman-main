const mongoose = require('mongoose');


const { Schema } = mongoose;
const OtpSchema = new Schema({
    email           : { type: String, default:"" },
    phone_no        : { type: String, default:"" },
    otp             : { type: String, required: true },
    expiresAt       : { type: Date, required: true,},
}, {
    timestamps: true,
    toObject: { getters: true },
    toJSON: { getters: true }
});

OtpSchema.index({ phone_no: 1 }, { expireAfterSeconds: 0 });
module.exports = mongoose.model('Otp', OtpSchema);