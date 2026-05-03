
const AdLabelModel = require('../models/AdLabel')
const CurrencyModel = require('../models/Currency')
const PriceunitModel = require('../models/Priceunit')
const TagModel = require('../models/Tag')
const ConditionModel = require('../models/Condition')
const User = require('../models/User')

exports.getAdsOption = async(type = 'adlabel', id) => {
    let response = null;
    
    if (type == 'adlabel') {
        const adLabel = await AdLabelModel.findOne({ _id:id, deletedAt: null }).select('name');
        response = adLabel ? adLabel.name : null;
    }
    if (type == 'currency') {
        const currencies = await CurrencyModel.find({ _id:id, deletedAt: null });
        response = currencies.length ? currencies.map(currency => currency.name) : [];
    }
    if (type == 'priceunit') {
        const priceUnit = await PriceunitModel.findOne({ _id:id,  deletedAt: null }).select('name');
        response = priceUnit ? priceUnit.name : null;
    }
    if (type == 'tag') {
        const tag = await TagModel.findOne({ _id:id,  deletedAt: null }).select('name');
        response = tag ? tag.name : null;
    }
    if (type == 'condition') {
        const condition = await ConditionModel.findOne({ _id:id,  deletedAt: null }).select('name');
        response = condition ? condition.name : null;
    }

    return response;
}
exports.getUserWithUnreadmsg = async ()  => {
    const users = await User.aggregate([
        { $match: { deletedAt: null } },
        {
            $lookup: {
                from: "chats",
                let: { userId: "$_id" },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $or: [
                                    { $eq: ["$sender", "$$userId"] },
                                    // { $eq: ["$receiver", "$$userId"] }
                                ]
                            }
                        }
                    },
                    { $sort: { createdAt: -1 } },
                    {
                        $group: {
                            _id: "$$userId",
                            unreadCount: {
                                $sum: { $cond: [{ $ne: ["$status", "read"] }, 1, 0] }
                            },
                            lastMessage: { $first: "$message" },
                            lastMessageTime: { $first: "$createdAt" },
                            lastMessageSender: { $first: "$receiver" }
                        }
                    },
                    // { $project: { _id: 0 ,message: 1, createdAt:1 } },
                ],
                as: "messages"
            }
        },
     
        {
            $project: {
                name:1,
                mobile:1,
                profile: { $cond: {
                    if: { $or: [{ $eq: ["$profile", null] }, { $eq: ["$profile", ""] }] }, 
                    then: { $concat: [process.env.BASEURL, "/uploads/default.jpeg"] },
                    else: { $concat: [process.env.BASEURL, "/uploads/customer/", "$profile"] }
                }},
                email:1, 
                unreadMessages: { $ifNull: [{ $arrayElemAt: ["$messages.unreadCount", 0] }, 0] },
                lastMessage: { $arrayElemAt: ["$messages.lastMessage", 0] },
                lastMessageTime: { $arrayElemAt: ["$messages.lastMessageTime", 0] },
                lastMessageSender: { $arrayElemAt: ["$messages.lastMessageSender", 0] }
            },
            
        },
        { $sort: { lastMessageTime: -1 } } 
    ]);
    return users;
}