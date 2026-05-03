const mongoose = require('mongoose');


const Schema = new mongoose.Schema({
    page           : { type:String , required: true },
    page_id        : { type: mongoose.Schema.Types.ObjectId,ref: 'PageList', required: true },
    section        : { type: String, required: true },
    section_id        : { type: mongoose.Schema.Types.ObjectId,ref: 'SectionList', required: true },
    title          : { type: String },
    description    : { type: String },
    order:{type:Number, required: true}
},{
    timestamps: true
});
module.exports = mongoose.model("Policy", Schema);
