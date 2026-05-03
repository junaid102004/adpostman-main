
const AddOnPlan = require("../models/AddOnPlan");
const AddOnPurchase = require("../models/AddOnPurchase");
const Payment = require("../models/Payment");
const { getActivePlanWithPayment } = require('../helpers/planHelper');
const moment = require('moment');
const { createRazorpayOrder } = require('../helpers/planHelper');
const mongoose = require('mongoose');
    
exports.listAddOnPlans = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'createdAt', orderDirection = -1 } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        const searchFilter = { deletedAt: null };

        if (query) {
            searchFilter["$or"] = [
                { type: { $regex: query, $options: 'i' } },
                { price: { $regex: query, $options: 'i' } },
                { duration: { $regex: query, $options: 'i' } }
            ];
        }

        const totalCount = await AddOnPlan.countDocuments(searchFilter);
        const addOnPlan = await AddOnPlan.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });
           
        return res.pagination(addOnPlan, totalCount, limit, pageNo);

    } catch (error) {
        return res.someThingWentWrong(error);
    }
};

exports.getAddonPlan = async (req, res) => {
    try {
        const { groupBy = "ads_balance" } = req.query;
        const type = (groupBy === "ads_balance") ? "ads" : "life";
        
        // Dynamically build the grouping object
        const group = (groupBy === "ads_balance") 
            ? { [groupBy]: `$${groupBy}` }
            : { [groupBy]: `$${groupBy}`, duration_type: "$duration_type" };
        
        const addOnPlan = await AddOnPlan.aggregate([
            { $match: { status: 1, type: type } },
            {
                $group: {
                    _id: group,
                    ads_balance: { $push: "$$ROOT" }
                }
            },
            {
                $project: {
                    key: {
                        $concat: (groupBy === "ads_balance") 
                            ? [{ $toString: `$_id.${groupBy}` }] 
                            : [{ $toString: `$_id.${groupBy}` }, " ", "$_id.duration_type"]
                    },
                    ads_balance: 1
                }
            },
            { $unwind: "$ads_balance" }, 
            {
                $group: {
                    _id: null,
                    result: 
                    {
                        $push: {
                            k: "$key",
                            v: "$ads_balance"
                        }
                    }
                }
            },
            {
                $sort: { [groupBy]: 1 }
            },
            {
                $replaceRoot: {
                    newRoot: {
                        $arrayToObject: "$result"
                    }
                }
            },
           
        ]);
        
        // console.log('asdfsd',transformedData)
        return res.success(addOnPlan[0]);


    } catch (error) {
      
        return res.someThingWentWrong(error);
    }
};

exports.createAddOnPlans = async (req, res) => {
    try {
        const data = req.body
        if(data.type =='ads') delete data.duration_type
        const addOnPlan = await AddOnPlan.create(data);
        return res.successInsert(addOnPlan);
    } catch (error) {
       
        return res.someThingWentWrong(error);
    }
};

exports.updateAddOnPlan = async (req, res) => {
    try {
        const { id } = req.params;
      
        const adOnplan = await AddOnPlan.findOneAndUpdate(
            { _id: id, deletedAt: null },
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!adOnplan) {
            return res.noRecords(false, 'Ad On Plan not found!');
        }

        return res.successUpdate(adOnplan);
    } catch (error) {
       
        return res.someThingWentWrong(error);
    }
};

exports.purchaseAddOnPlan = async (req, res) => {
    try {
        const user_id = req.admin_id;
        const { plan_id } = req.body;

        const addOnPlan = await AddOnPlan.findOne({ _id: plan_id, deletedAt: null });
       
        if (!addOnPlan) {
            return res.noRecords(false,'Add-On Plan not found!');
        }

        const existingCurrentPlan  = await getActivePlanWithPayment(user_id)
         const purchaseDate  = moment().startOf('day').toDate();
        if (!existingCurrentPlan) {
            return res.noRecords(false,'You dont have any exitsting plan !');
        }
      
        const addOnPlanPurchase = new AddOnPurchase({
            user_id,
            plan_id,
            plan_type: addOnPlan?.type,
            plan_price: addOnPlan.price,
            plan_duration: addOnPlan.duration,
            duration_type: addOnPlan.duration_type,
            ads_balance: addOnPlan.ads_balance,
            features: addOnPlan.features,
            purchase_date: purchaseDate,
            expiry_date: existingCurrentPlan.expiry_date,
            status: 1
        });
        await addOnPlanPurchase.save();

        let razorpayOrder = await createRazorpayOrder(addOnPlanPurchase._id, addOnPlanPurchase.plan_price);

        const payment = new Payment({
            user_id,
            entity_type: 'add_on_plan',
            entity_id: addOnPlanPurchase._id,
            razorpay_order_id: razorpayOrder.id,
            razorpay_payment_id: null,
            payment_status: 'pending',
            amount: addOnPlan.price,
            payment_date: new Date()
        });
        await payment.save();

        return res.successInsert(payment);
    } catch (error) {
        console.log(error)
        return res.someThingWentWrong(error);
    }
};


exports.userActiveAddOnDetails = async (req, res) => {
    try {
        const user_id = req.admin_id;
        const filters = { user_id, status: 1 };

        const result = await getUserActiveAddonPurchaseDetail(filters);

        if (result.length === 0) {
            return res.noRecords(false, 'No active Add-On Plans found!');
        }

        return res.success(result);
    } catch (error) {
        console.error('Error:', error);
        return res.someThingWentWrong(error);
    }
};

exports.listUserAddOnPlanPurchases = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, orderBy = 'createdAt', orderDirection = -1 } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;
        const filters = {};
        const result = await getAddOnPlanList(filters, skip, limit, orderBy, sortOrder);
       
        const total = result[0]?.total[0]?.count || 0;
        const records = result[0]?.records || [];
        console.log("records", records)
        return res.pagination(records, total, limit, pageNo);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
};
  
exports.addonPlanDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const filters = { _id: new mongoose.Types.ObjectId(id) };
        const result = await getAddonPurchaseDetail(filters);
        
        if(result.length > 0) {
            return res.success(result[0]);
        }
        return res.noRecords(false, 'No Add-on Plan Found');
    } catch (error) {
        return res.someThingWentWrong(error);
    }
};


const getAddOnPlanList = async (filters = {}, skip, limit, orderBy, sortOrder) => {
    try {
       
        const result = await AddOnPurchase.aggregate([
            {  $match: filters },
            {
                $lookup: {
                    from: "users",
                    let: { userId: "$user_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$_id", "$$userId"] } } },
                        { $project: { _id: 0 , name:1, } }, // Exclude unnecessary fields
                    ],
                    as: "userData"
                }
            },
            { $unwind: { path: '$userData', preserveNullAndEmptyArrays: true } },
            {
                $lookup: {
                    from: "add_on_plans",
                    let: { planId: "$plan_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$_id", "$$planId"] } } },
                        { $project: { _id: 0 , name:1,type:1 } }, // Exclude unnecessary fields
                    ],
                    as: "planData"
                }
            },
            { $unwind: { path: '$planData', preserveNullAndEmptyArrays: true } },
            {
                $lookup: {
                    from: "payments",
                    let: { paymentId: "$_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$entity_id", "$$paymentId"] } } },
                        { $project: { _id: 0 , payment_status:1, payment_date:1} }, // Exclude unnecessary fields
                    ],
                    as: "paymentData"
                }
            },
            { $unwind: { path: '$paymentData', preserveNullAndEmptyArrays: true } },
            { 
                $project: { 
                    _id: 1 ,
                    userName: { $ifNull :['$userData.name',''] },
                    planName: { $ifNull :['$planData.name',''] },
                    purchase_date:1,
                    ads_balance:1,
                    plan_duration:1,
                    plan_price:1,
                    plan_type:1,
                    plan_id:1,
                    features:1,
                    status:1,
                    expiry_date:1,
                    paymentStatus:{ $ifNull :['$paymentData.payment_status',0] },
                } 
            },
            {
                $facet: {
                    total: [{ $count: "count" }],        
                    records: [
                        ...(skip ? [{ $skip: skip }] : []), 
                        ...(limit ? [{ $limit: limit }] : []),
                        ...(orderBy ? [{ $sort: { [orderBy]: sortOrder } }] : [])
                    ] 
                }
            }   
        ]);

        return result;
    } catch (error) {
        console.error('Error:', error);
        return [];
    }
};


const getAddonPurchaseDetail = async (filters = {}) => {
    try {
        return await AddOnPurchase.aggregate([
            { $match: filters },
            {
                $lookup: {
                    from: "users",
                    let: { userId: "$user_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$_id", "$$userId"] } } },
                        { $project: { _id: 0, name: 1 } }
                    ],
                    as: "userData"
                }
            },
            { $unwind: { path: '$userData', preserveNullAndEmptyArrays: true } },
            {
                $lookup: {
                    from: "add_on_plans",
                    let: { planId: "$plan_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$_id", "$$planId"] } } },
                        { $project: { _id: 0, name: 1 } }
                    ],
                    as: "planData"
                }
            },
            { $unwind: { path: '$planData', preserveNullAndEmptyArrays: true } },
            {
                $lookup: {
                    from: "payments",
                    let: { paymentId: "$_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$entity_id", "$$paymentId"] } } },
                        { $project: { _id: 0, payment_status: 1, payment_date: 1 } }
                    ],
                    as: "paymentData"
                }
            },
            { $unwind: { path: '$paymentData', preserveNullAndEmptyArrays: true } },
            {
                $project: {
                    userName: { $ifNull: ['$userData.name', ''] },
                    planName: { $ifNull: ['$planData.name', ''] },
                    purchase_date: 1,
                    ads_balance: 1,
                    plan_duration: 1,
                    plan_price: 1,
                    plan_type: 1,
                    plan_id: 1,
                    duration_type: 1,
                    features: 1,
                    status: 1,
                    expiry_date: 1,
                    paymentStatus: { $ifNull: ['$paymentData.payment_status', 0] }
                }
            }
        ]);
    } catch (error) {
        console.error('Error:', error);
        return [];
    }
};

const getUserActiveAddonPurchaseDetail = async (filters = {}) => {
    try {
        return await AddOnPurchase.aggregate([
            { $match: filters },
            {
                $lookup: {
                    from: "add_on_plans",
                    let: { planId: "$plan_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$_id", "$$planId"] } } },
                        { $project: { _id: 0, name: 1, type: 1, features: 1 } }
                    ],
                    as: "planData"
                }
            },
            { $unwind: { path: '$planData', preserveNullAndEmptyArrays: true } },
            {
                $project: {
                    planName: { $ifNull: ['$planData.name', ''] },
                    planType: { $ifNull: ['$planData.type', ''] },
                    features: { $ifNull: ['$planData.features', []] },
                    purchase_date: 1,
                    expiry_date: 1,
                    ads_balance: 1,
                    plan_duration: 1,
                    plan_price: 1,
                    duration_type: 1,
                    status: 1
                }
            }
        ]);
    } catch (error) {
        console.error('Error:', error);
        return [];
    }
};