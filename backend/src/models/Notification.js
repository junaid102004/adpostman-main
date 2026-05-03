const mongoose = require('mongoose');

const Schema = new mongoose.Schema({
    receiverId: { type: mongoose.Schema.Types.ObjectId, required: true }, // User/Admin ID
    receiverName: { type: String, required: true },
    receiverType: { type: String, enum: ['User', 'Admin'], required: true }, // Identify collection
    senderId: { type: mongoose.Schema.Types.ObjectId }, // Optional, if sent by a user
    senderName: { type: String, required: true },
    title:{ type: String, required: true },
    message: { type: String, required: true },
    type: { type: String, enum: ['chat', 'default'], default: "default" },
    isRead: { type: Boolean, default: false },
    redirectUrl: { type: String },
    metadata: { type: Object }, // Extra payload (e.g., orderId, type)
}, {
    timestamps: true,
    toObject: { getters: true },
    toJSON: { getters: true }
});


module.exports = mongoose.model('Notification', Schema);