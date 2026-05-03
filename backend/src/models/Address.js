const mongoose = require('mongoose');

const AddressSchema = new mongoose.Schema({
    userId      : { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    street      : { type: String, required: true },
    area        : { type: String, required: true },
    city        : { type: String, required: true },
    state       : { type: String, required: true },
    country     : { type: String, required: true },
    pincode     : { type: String, required: true },
    isDefault   : { type: Boolean, default: false }, 
}, {
    timestamps: true
});

module.exports = mongoose.model('Address', AddressSchema);