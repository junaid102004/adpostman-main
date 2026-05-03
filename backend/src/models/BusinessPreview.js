
const mongoose = require('mongoose');
const { Schema } = mongoose;

const BusinessPreviewSechme= new Schema({
    owner_id        : { type: Schema.Types.ObjectId, ref: 'User',trim: true},
    uniqueId        : { type: String , trim: true},
    category_id     : { type: Schema.Types.ObjectId, ref: 'Category',trim: true, default:null},
    mainCategory    : { type: Schema.Types.ObjectId, ref: 'Category',trim: true, default:null},
    SubCategory     : { type: Schema.Types.ObjectId, ref: 'Category',trim: true, default:null},
    ChildCategory   : { type: Schema.Types.ObjectId, ref: 'Category',trim: true, default:null},
    other           : { type: Number, default:0},
    category        : { type: String, default:""},

    country_id      : { type: mongoose.Schema.Types.Number, default:null},
    state_id        : { type: mongoose.Schema.Types.Number, default:null},
    city_id         : { type: mongoose.Schema.Types.Number, default:null},

    business_name   : { type: String, trim: true, default:""},
    story           : { type: String, trim: true, default:""},
    specialities    : { type: [String], trim: true},
    business_tag    : [{
                        id: { type: mongoose.Schema.Types.ObjectId, ref:'Tag',default:null},
                        name: { type: String, trim: true, required: true },
                    }],
    business_label  : { type: mongoose.Schema.Types.ObjectId, ref: 'adLabel', default: null },
    time_in_business: { type: mongoose.Schema.Types.ObjectId, ref: 'Condition', default:null},
    year_ago        : { type: Number ,default:0},
                    
    hour_type       : { type: String, trim: true, enum: ['selected','alwas'], default:'alwas'},
    opening_hours   : {
                        type: [{
                                day     : { type: String, required: true }, // e.g., "Monday"
                                open    : { type: String, required: true }, // e.g., "09:00 AM"
                                close   : { type: String, required: true }, // e.g., "05:00 PM"
                            }],
                            default: []
                      },
    logo            : { type: String},
    banner          : { type: String},
    gallery         : { type: [String]},
    attachments     : { type: String },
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
    status          : { type: Number, default: 0 }, // 0 pending / 1 => complete , 2 => final submited
    step            : { type: Number, default: 0 },
    deletedAt       : { type: Date,default: null},
  
},{timestamps: true, toObject: { getters: true }, toJSON: { getters: true }});

BusinessPreviewSechme.index({ country_id:1}); 
BusinessPreviewSechme.index({ state_id:1}); 
BusinessPreviewSechme.index({ city_id:1}); 

BusinessPreviewSechme.virtual('country', {
    ref: 'Country', 
    localField: 'country_id',
    foreignField: 'id', 
    justOne: true, 
});

BusinessPreviewSechme.virtual('state', {
    ref: 'State', 
    localField: 'state_id', 
    foreignField: 'id', 
    justOne: true, 
});

BusinessPreviewSechme.virtual('city', {
    ref: 'City', // The model to use
    localField: 'city_id', // Field in `State`
    foreignField: 'id', // Field in `Country`
    justOne: true, // Set to `true` if expecting a single document
});

const BusinessPreview = mongoose.model("BusinessPreview", BusinessPreviewSechme);

module.exports = BusinessPreview;
