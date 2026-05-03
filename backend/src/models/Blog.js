
const mongoose = require('mongoose');
const Label = require('./Label');

const { Schema } = mongoose;

const BlogSchema = new Schema({
    slug                : { type: String, unique: true, trim: true,},
    title               : { type: String, required: true, trim: true},
    sort_description    : { type: String, required: true, trim: true},
    content             : { type: String, required: true, trim: true},
    read_time           : { type: Number, required: true,trim: true},
    tags                : { type: [String], trim: true },
    image               : { type: String, default: "user/avatar.png", get: (value) => `${process.env.BASEURL}/uploads/blogs/${value}`},
    author_id           : { type: Schema.Types.ObjectId, ref: 'Blogauthor',trim: true},
    category_id         : { type: Schema.Types.ObjectId, ref: 'Category',trim: true},
    views               : { type: Number, default: 0 },
    status              : { type: Number, default: 1 },
    deletedAt           : { type: Date,default: null},
  
},{timestamps: true, toObject: { getters: true }, toJSON: { getters: true }});


BlogSchema.index({ auther_id: 1 }); // Index on author_id
BlogSchema.index({ category_id: 1 }); // Index on category_id

BlogSchema.methods.getDynamicLabel = async function () {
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

const Blog = mongoose.model("Blog", BlogSchema);

module.exports = Blog;
