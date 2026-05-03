const mongoose = require("mongoose")

const Schema = new mongoose.Schema({
    name: { type: String },
    uniqKey: { type: String },
    page_id: { type: mongoose.Schema.Types.ObjectId, ref: 'PageList' },
    status          : { type: Number, default: 1 },
}, {
    timestamps: true
})
Schema.index({ uniqKey: 1,page_id:1});
module.exports = mongoose.model("SectionList", Schema)