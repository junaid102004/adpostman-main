
const mongoose = require('mongoose');
const Label = require('../models/Label');
const { Schema } = mongoose;


const AdvertisementSchema = new Schema({
    slug            : { type: String, unique: true, trim: true},
    uniqueId        : { type: String , trim: true},
    category_id     : { type: Schema.Types.ObjectId, ref: 'Category',trim: true, default:null},
    mainCategory    : { type: Schema.Types.ObjectId, ref: 'Category',trim: true, default:null},
    SubCategory     : { type: Schema.Types.ObjectId, ref: 'Category',trim: true, default:null},
    ChildCategory   : { type: Schema.Types.ObjectId, ref: 'Category',trim: true, default:null},
    owner_id        : { type: Schema.Types.ObjectId, ref: 'User',trim: true},
    
    local_url       : { type: String, trim: true, default: ""},
    
    country_id      : { type: mongoose.Schema.Types.Number, default:null},
    state_id        : { type: mongoose.Schema.Types.Number, default:null},
    city_id         : { type: mongoose.Schema.Types.Number, default:null},

    title           : { type: String, trim: true, default:""},
    description     : { type: String, trim: true}, /// description
    advertisement_tag: [{
                        id: { type: mongoose.Schema.Types.ObjectId, ref:'Tag', default:null},
                        name: { type: String, trim: true, required: true },
                        }],
    pricing         : { type: String, trim: true, enum: ['single','range'], default:'range'}, // 1=> single price , 2= > price range
    price_type      : { type: Number, trim: true, enum: [1,2], default:1}, //1= Fixed , 2= Percent
    currency        : { type: Schema.Types.ObjectId, ref: 'Currency', default:null},
    price_unit      : { type: Schema.Types.ObjectId, ref: 'Priceunit', default:null},
    price           : { type: Number, trim: true, default:0},
    minPrice        : { type: Number, trim: true, default:0},
    maxPrice        : { type: Number, trim: true, default:0},
    ad_label        : { type: mongoose.Schema.Types.ObjectId, ref: 'adLabel', default: null },
    condition       : { type: mongoose.Schema.Types.ObjectId, ref: 'Condition', default:null},
    hour_type       : { type: String, trim: true, enum: ['selected','alwas'], default:'alwas'},
    opening_hours   : {
                        type: [{
                                day     : { type: String, required: true }, // e.g., "Monday"
                                open    : { type: String, required: true }, // e.g., "09:00 AM"
                                close   : { type: String, required: true }, 
                                enabled : { type: Boolean, default: false },
                            }],
                            default: []
                        },
    image          : {
                        type: [String], // Array of strings
                        default: ["user/avatar.png"], // Default array with a single default image
                        get: (values) => values.map(value => `${process.env.BASEURL}/uploads/advertisement/${value}`),
                    },
    attachments     : { type: String, default: "", get: (value) => `${process.env.BASEURL}/uploads/advertisement/${value}`},
    video           : { type: String, trim: true  },

    name            : { type: String, trim: true, default :""},
    email           : { type: String, trim: true, default :""},
    website         : { type: String, trim: true, default :""},
    phone           : { type: String, trim: true, default :""},
    whatsapp        : { type: String, trim: true, default :""},
    phone_code      : { type: String, trim: true, default :""},
    social_profile  : {
        facebook    : { type: String, default :'' },
        linkedin    : { type: String, default :'' }, 
        instagram   : { type: String, default :'' }, 
        youtube     : { type: String, default :'' }, 
        x           : { type: String, default :'' }, 
    },
    address         : { type: String, trim: true, default :""},
    zip             : { type: String, trim: true, default :""},
    lat             : { type: String, trim: true, default :""},
    long            : { type: String, trim: true, default :""},

    
    status          : { type: Number, default: 0 },
    is_feature      : { type: Number, default: 0 },
    views           : { type: Number, default: 0 },
    likes           : [{ type: Schema.Types.ObjectId, ref: 'User' }],
    deletedAt       : { type: Date,default: null},
  
},{timestamps: true, toObject: { getters: true }, toJSON: { getters: true }});

AdvertisementSchema.index({ country_id:1}); 
AdvertisementSchema.index({ state_id:1}); 
AdvertisementSchema.index({ city_id:1}); 
AdvertisementSchema.index({ owner_id: 1, category_id: 1 }); 
AdvertisementSchema.index({ likes: 1 });

AdvertisementSchema.methods.addLike = async function(userId) {
    if (!this.likes.includes(userId)) {
        this.likes.push(userId);
        await this.save();
    }
}

AdvertisementSchema.methods.removeLike = async function(userId) {
    this.likes = this.likes.filter(id => id.toString() !== userId.toString());
    await this.save();
};

// AdvertisementSchema.pre('find', function() {
//     this.populate({
//         path: 'likes',
//         select: 'id name'
//     });
// });

AdvertisementSchema.methods.getDynamicLabel = async function () {
    const labels = await Label.find(); // Perform the asynchronous operation
    const label = [];

    labels.forEach((tag) => {
        if (tag.type === 'day') {
            const now = new Date();
            const daysAgo = new Date();
            daysAgo.setDate(now.getDate() - tag.value);
            if (this.createdAt >= daysAgo) {
                label.push({
                    label : tag.label,
                    color_code : tag.color_code,
                    location : tag.location
                });
            }
        }
        if (tag.type === 'view') {
            if (this.views && this.views > tag.value) {
                label.push({
                    label : tag.label,
                    color_code : tag.color_code,
                    location : tag.location
                });
            }
        }
    });

    return label;
};

AdvertisementSchema.virtual('country', {
    ref: 'Country', 
    localField: 'country_id',
    foreignField: 'id', 
    justOne: true, 
});

AdvertisementSchema.virtual('state', {
    ref: 'State', 
    localField: 'state_id', 
    foreignField: 'id', 
    justOne: true, 
});

AdvertisementSchema.virtual('city', {
    ref: 'City', // The model to use
    localField: 'city_id', // Field in `State`
    foreignField: 'id', // Field in `Country`
    justOne: true, // Set to `true` if expecting a single document
});

const Advertisement = mongoose.model("Advertisement", AdvertisementSchema);

module.exports = Advertisement;
