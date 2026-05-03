
const mongoose = require('mongoose');

const { Schema } = mongoose;

const FaqSchema = new Schema({
    faq_category_id     : { type: Schema.Types.ObjectId, ref: 'FaqCategory',trim: true},
    question            : { type: String, required: true, trim: true},
    answer              : { type: String, required: true, trim: true},
    status              : { type: Number, default: 1 },
    populer             : { type: Number, default: 0 },
    deletedAt           : { type: Date, default: null},
}, {
    timestamps: true,
    toObject: { getters: true },
    toJSON: { getters: true }
});

FaqSchema.index({ faq_category_id: 1 }); 

FaqSchema.pre(/^find/, function (next) {
    this.where({ deleted_at: null });
    next();
});

module.exports = mongoose.model('Faq', FaqSchema);