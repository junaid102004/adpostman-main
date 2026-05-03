const mongoose = require('mongoose');

const { Schema } = mongoose;

const BannerSchema = new Schema({
    slug: {
        type: String,
        required: true,
        trim: true
    },
    type: {
        type: Number,   // 1 Banner, 2 heading, 3 trending search
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    short_description: {
        type: String,
        required: false,
        default: "",
        trim: true
    },
    tag: {
        type: String,
        default: "",
        trim: true
    },

    page: {
        type: String,
        trim: true,
    },
    page_id: {
        type: Schema.Types.ObjectId, ref: 'PageList',
        trim: true,
    },
    section: {
        type: String,
        trim: true,
    },
    section_id: {
        type: Schema.Types.ObjectId, ref: 'SectionList',
        trim: true,
    },
    button1: {
        type: Object,
        properties: {
            text: { type: String }, // Text of the button (e.g., "Click Me")
            url: { type: String, get: (value) => `${process.env.BASEURL}/${value}` },  // URL the button redirects to
        },
    },

    button2: {
        type: Object,
        properties: {
            text: { type: String }, // Text of the button (e.g., "Click Me")
            url: { type: String, get: (value) => `${process.env.BASEURL}/${value}` },  // URL the button redirects to
        },
    },
    image: { type: String, default: "user/avatar.png", get: (value) => `${process.env.BASEURL}/uploads/banner/${value}`},
    
    image_size: {
        type: String,
    },
    status : { type: Number, default: 1 },
    order: {
        type: mongoose.Schema.Types.Mixed,
        default: 0
    },
    deletedAt: { type: Date, default: null },
}, {
    timestamps: true,
    toObject: { getters: true },
    toJSON: { getters: true }
});

BannerSchema.index({ page_id: 1, section_id: 1});

module.exports = mongoose.model('Banner', BannerSchema);