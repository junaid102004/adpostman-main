const Chat = require('../models/Chat');
const mongoose = require("mongoose");
exports.getChatHistory = async (req, res) => {
  try {
    const { sender, receiver } = req.params;
 
    const messages = await Chat.find({
      $or: [
        { sender: new mongoose.Types.ObjectId(sender), receiver: new mongoose.Types.ObjectId(receiver) },
        { sender: new mongoose.Types.ObjectId(receiver), receiver: new mongoose.Types.ObjectId(sender) }
      ]
    }).sort({ createdAt: 1 });
   
    return res.success(messages);
  
  } catch (err) {  
    return res.someThingWentWrong(err);
  }
};
