const mongoose = require('mongoose');
const { Schema } = mongoose;
const BlogauthorSchema = new Schema({
    slug                    : { type: String, unique: true, trim: true,},
    author_name             : { type: String, required: true, trim: true}, 
    about_author            : { type: String, required: true, trim: true}, 
    designation_id          : { type: Schema.Types.ObjectId, ref: 'Designation'}, 
    business_id             : { type: Schema.Types.ObjectId, ref: 'Business'}, 
    youtube_url             : { type: String, trim:true,}, 
    facebook_url            : { type: String, trim:true}, 
    linkedin_url            : { type: String, trim:true}, 
    instagram_url           : { type: String, trim:true}, 
    x_url                   : { type: String, trim:true},   
    image                   : { type: String, required: true, get: (value) => `${process.env.BASEURL}/uploads/blogauthor/${value}`},
    
    status          : { type: Number, default: 1 },
    deletedAt               : { type: Date, default: null},
},{
    timestamps: true,
    toObject: { getters: true },
    toJSON: { getters: true }
});

BlogauthorSchema.index({ designation_id: 1 });
BlogauthorSchema.index({ business_id: 1 });     


BlogauthorSchema.virtual('name').get(function () {
    return `${this.author_name}`.trim();
});

module.exports = mongoose.model('Blogauthor', BlogauthorSchema);