
const mongoose = require('mongoose');

const { Schema } = mongoose;

const BusinessSchema = new Schema({
    slug            : { type: String, unique: true,trim: true},
    owner_id        : { type: Schema.Types.ObjectId, ref: 'User',trim: true},
    uniqueId        : { type: String , trim: true},
    category_id     : { type: Schema.Types.ObjectId, ref: 'Category',trim: true},
    mainCategory    : { type: Schema.Types.ObjectId, ref: 'Category',trim: true, default:null},
    SubCategory     : { type: Schema.Types.ObjectId, ref: 'Category',trim: true, default:null},
    ChildCategory   : { type: Schema.Types.ObjectId, ref: 'Category',trim: true, default:null},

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
                            day     : { type: String }, // e.g., "Monday"
                            open    : { type: String }, // e.g., "09:00 AM"
                            close   : { type: String }, // e.g., "05:00 PM"
                        }],
                        default: []
                    },
    logo            : { type: String, default: "user/avatar.png", get: (value) => `${process.env.BASEURL}/uploads/business/${value}`},
    banner          : { type: String, default: "user/avatar.png", get: (value) => `${process.env.BASEURL}/uploads/business/${value}`},
    gallery         : {
                        type: [String], // Array of strings
                        default: ["user/avatar.png"], // Default array with a single default image
                        get: (values) => values.map(value => `${process.env.BASEURL}/uploads/business/${value}`),
                    },
    attachments     : { type: String, default: "", get: (value) => `${process.env.BASEURL}/uploads/business/${value}`},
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
   
    is_feature      : { type: Number, default: 0 },
    views           : { type: Number, default: 0 },
    likes           : [{ type: Schema.Types.ObjectId, ref: 'User' }],
    status          : { type: Number, default: 1 },
    deletedAt       : { type: Date,default: null},
  
},{timestamps: true, toObject: { getters: true }, toJSON: { getters: true }});



BusinessSchema.methods.addLike = async function(userId) {
    if (!this.likes.includes(userId)) {
        this.likes.push(userId);
        await this.save();
    }
}

BusinessSchema.methods.removeLike = async function(userId) {
    this.likes = this.likes.filter(id => id.toString() !== userId.toString());
    await this.save();
};

// BusinessSchema.pre('find', function() {
//     this.populate('likes');
// });

BusinessSchema.virtual('country', {
    ref: 'Country', // The model to use
    localField: 'country_id', // Field in `State`
    foreignField: 'id', // Field in `Country`
    justOne: true, // Set to `true` if expecting a single document
});

BusinessSchema.virtual('state', {
    ref: 'State', // The model to use
    localField: 'state_id', // Field in `State`
    foreignField: 'id', // Field in `Country`
    justOne: true, // Set to `true` if expecting a single document
});

BusinessSchema.virtual('city', {
    ref: 'City', // The model to use
    localField: 'city_id', // Field in `State`
    foreignField: 'id', // Field in `Country`
    justOne: true, // Set to `true` if expecting a single document
});


const Business = mongoose.model("Business", BusinessSchema);

module.exports = Business;
