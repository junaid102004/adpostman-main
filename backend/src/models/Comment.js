
const mongoose = require('mongoose');

const { Schema } = mongoose;

const CommentSchema = new Schema({
    comment             : { type: String, required: true, trim: true},
    name                : { type: String, required: true, trim: true},
    email               : { type: String, required: true, trim: true},
    userId              : { type: Schema.Types.ObjectId, ref: 'User', default:null},
    blogId              : { type: Schema.Types.ObjectId, ref: 'Blog'},
    parentCommentId     : { type: Schema.Types.ObjectId, ref: 'Comment'},
    deletedAt           : { type: Date,default: null},
},{timestamps: true, toObject: { getters: true }, toJSON: { getters: true }});

CommentSchema.index({ userId: 1 });
CommentSchema.index({ blogId: 1 });

CommentSchema.statics.getCommentTree = async function (where) {
    let comments = await this.find(where,"_id name parentCommentId comment email userId blogId");
    // categories = JSON.parse(JSON.stringify(categories));
    // return categories
    //   .filter(r => r.parent == null)
    //   .map(r => ({ 
    //     ...r, 
    //     children : categories
    //     .filter(rIn => String(rIn.parent) === String(r._id)) 
    //     .map(rr => ({ 
    //       ...rr, 
    //       children : categories.filter(rrIn => String(rrIn.parent) === String(rr._id)) 
    //     }) )
    //   }) );
  
    const buildTree = (parentId) => {
      return comments
        .filter((comment) => String(comment.parentCommentId) === String(parentId))
        .map((comment) => ({
          ...comment,   children: buildTree(comment._id),
        }));
    };
  
    return buildTree(null); // Start with top-level categories
  };
  

const Comment = mongoose.model("Comment", CommentSchema);


module.exports = Comment;
