const mongoose = require("mongoose");

const ReviewSchema = new mongoose.Schema(
  {
    reference_id           : { type: mongoose.Schema.Types.ObjectId, required: true, index: true }, // ID of Advertisement, Business, or Post
    reference_type         : { type: String, enum: ["Advertisement", "Business", "User"], required: true }, // Type of entity being reviewed
    user_id                : { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    rating                 : { type: Number, required: true, min: 1, max: 5 },
    title                  : { type: String, trim: true },
    comment                : { type: String, trim: true, maxlength: 500 },
    is_approved            : { type: Boolean, default: true },
  },
  { timestamps: true }
);

// ** Indexing for Faster Lookups **

ReviewSchema.index({ rating: -1 });

// ** Virtual Field: Get Formatted Date **
ReviewSchema.virtual("formattedDate").get(function () {
  return new Date(this.createdAt).toLocaleString();
});

// ** Aggregate Function: Calculate Average Rating for a Reference (Advertisement, Business, or Post) **
ReviewSchema.statics.calculateAvgRating = async function (referenceId, referenceType) {

  const result = await Review.aggregate([
    { $match: { reference_id: referenceId, reference_type: referenceType, is_approved: true } },
    { $group: { _id: "$reference_id", avgRating: { $avg: "$rating" } } }
  ]);

  return result.length ? result[0].avgRating.toFixed(2) : 0;
};

// ** Auto Update Reference's Average Rating After Review Save **
ReviewSchema.post("save", async function (doc) {
  const avgRating = await ReviewSchema.statics.calculateAvgRating(doc.reference_id, doc.reference_type);
  
  let model;
  if (doc.reference_type === "Advertisement") model = "Advertisement";
  else if (doc.reference_type === "Business") model = "Business";
  else if (doc.reference_type === "User") model = "User";

  if (model) {
    await mongoose.model(model).findByIdAndUpdate(doc.reference_id, { avg_rating: avgRating });
  }
});

const Review = mongoose.model("Review", ReviewSchema);
module.exports = Review;
