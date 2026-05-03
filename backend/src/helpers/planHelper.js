const mongoose = require('mongoose');
const { PlanPurchase, Plan } = require('../models');
const razorpay = require('../helpers/razorpay');

const getActivePlanPurchase = async (userId) => {
    const currentDate = new Date();
    const activePurchase = await PlanPurchase.findOne({
        user_id: new mongoose.Types.ObjectId(userId),
        status: 1,
        purchase_date: { $lte: currentDate },
        expiry_date: { $gte: currentDate },
        deletedAt: null
    }).sort({ purchase_date: -1 });
    if (!activePurchase) {
        const freePlan = await Plan.findOne({ type: 'free', status: 1, deletedAt: null });
        if (!freePlan) throw new Error('No free plan available');
        return { features: freePlan.features, ads_balance: freePlan.ads_balance };
    }

    return activePurchase;
};

const getActivePlanWithPayment = async (userId) => {
    try {
        const currentDate = new Date();
        const result = await PlanPurchase.aggregate([
            {
                $match: {
                    user_id: new mongoose.Types.ObjectId(userId),
                    status: 1,
                    deletedAt: null,
                    purchase_date: { $lte: currentDate },
                    expiry_date: { $gte: currentDate }
                }
            },
            {
                $lookup: {
                    from: "payments",
                    localField: "_id",
                    foreignField: "entity_id",
                    as: "paymentDetails"
                }
            },
            {
                $unwind: { 
                    path: "$paymentDetails", 
                    preserveNullAndEmptyArrays: true 
                }
            },
            {
                $lookup: {
                    from: "plans",
                    localField: "plan_id",
                    foreignField: "_id",
                    as: "planDetail"
                }
            },
            {
                $unwind: { 
                    path: "$planDetail", 
                    preserveNullAndEmptyArrays: true 
                }
            },
            {
                $match: {
                    "paymentDetails.payment_status": "success"
                }
            },
            { $sort: { createdAt: -1 } },
            { $limit: 1 },
            {
                $project: {
                    _id: 1,
                    user_id: 1,
                    plan_id: 1,
                    planName: "$planDetail.name",
                    plan_type: 1,
                    plan_price: 1,
                    plan_duration: 1,
                    ads_balance: 1,
                    features: 1,
                    purchase_date: 1,
                    expiry_date: 1,
                    status: 1,
                    deletedAt: 1,
                    createdAt: 1,
                    updatedAt: 1,
                    "paymentDetails.razorpay_order_id": 1,
                    "paymentDetails.razorpay_payment_id": 1,
                    "paymentDetails.payment_status": 1,
                    "paymentDetails.amount": 1,
                    "paymentDetails.payment_date": 1
                }
            }
        ]);

        return result.length > 0 ? result[0] : null;
    } catch (error) {
        console.error("Error:", error);
        return null;
    }
};

const getFreePlanWith = async (userId) => {
    try {
      
        const result = await PlanPurchase.aggregate([
            {
                $match: {
                    user_id: new mongoose.Types.ObjectId(userId),
                    status: 1,
                    plan_type:"free",
                    deletedAt: null,
                }
            },
           
            {
                $lookup: {
                    from: "plans",
                    localField: "plan_id",
                    foreignField: "_id",
                    as: "planDetail"
                }
            },
            {
                $unwind: { 
                    path: "$planDetail", 
                    preserveNullAndEmptyArrays: true 
                }
            },
            { $sort: { createdAt: -1 } },
            { $limit: 1 },
            {
                $project: {
                    _id: 1,
                    user_id: 1,
                    plan_id: 1,
                    planName: "$planDetail.name",
                    plan_type: 1,
                    plan_price: 1,
                    plan_duration: 1,
                    ads_balance: 1,
                    features: 1,
                    purchase_date: 1,
                    expiry_date: 1,
                    status: 1,
                    deletedAt: 1,
                    createdAt: 1,
                    updatedAt: 1,
                }
            }
        ]);

        return result.length > 0 ? result[0] : null;
    } catch (error) {
        console.error("Error:", error);
        return null;
    }
};

const createRazorpayOrder = async (orderId, planPrice) => {
    try {
     
        const razorpayOrder = await razorpay.orders.create({
            amount: planPrice * 100,
            currency: 'INR',
            receipt: `plan_${orderId}`,
            payment_capture: 1,
            notes: {
                purchase_id: orderId.toString(),
                type: 'plan'
            }
        });
        return razorpayOrder;
    } catch (error) {
 
        throw new Error('Failed to create Razorpay order');
    }
};

module.exports = { getActivePlanPurchase , createRazorpayOrder, getFreePlanWith, getActivePlanWithPayment};