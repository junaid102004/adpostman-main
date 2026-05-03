const Payment = require("../models/Payment");
const PromotionPlan = require("../models/PromotionPlan");
const PromotionPlanPurchase = require("../models/PromotionPlanPurchase");
const { createRazorpayOrder } = require('../helpers/planHelper');
const moment = require('moment');
const mongoose = require('mongoose');

exports.listPromotionPlans = async (req, res) => {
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

        const totalCount = await PromotionPlan.countDocuments(searchFilter);
        const promotionPlan = await PromotionPlan.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(promotionPlan, totalCount, limit, pageNo);

    } catch (error) {
        return res.someThingWentWrong(error);
    }
};


exports.getPromotionPlan = async (req, res) => {
    try {
        const groupBy = "duration" 

        const promotionPlan = await PromotionPlan.aggregate([
            { $match: { status:1} },
            {
                $group: {
                    _id: `$${groupBy}`,
                    promotion: { $push: "$$ROOT" }
                }
            },
            {
                $sort: { [groupBy]: 1 }
            },
             
        ]);

        const transformedData = promotionPlan.reduce((acc, item) => {
            acc[item._id] = item.promotion;
            return acc;
        }, {});

        return res.success(transformedData);


    } catch (error) {
        return res.someThingWentWrong(error);
    }
};

exports.createPromotionPlans = async (req, res) => {
    try {
        const promotionPlan = await PromotionPlan.create(req.body);
        return res.successInsert(promotionPlan);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
};

exports.updatePromotionPlan = async (req, res) => {
    try {
        const { id } = req.params;
        const allowedUpdates = ['name', 'description', 'type', 'price', 'duration', 'ads_balance', 'features', 'status'];
        const updates = Object.keys(req.body).filter(key => allowedUpdates.includes(key));

        if (updates.length === 0) {
            return res.status(400).send({ error: 'No valid fields to update!' });
        }

        const promotionPlan = await PromotionPlan.findOne({ _id: id, deletedAt: null });

        if (!promotionPlan) {
            return res.status(404).send({ error: 'Promotion Plan not found!' });
        }

        updates.forEach(update => promotionPlan[update] = req.body[update]);
        await promotionPlan.save();

        return res.successUpdate(promotionPlan);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
};


exports.purchasePromotionPlan = async (req, res) => {
    try {
        const user_id = req.admin_id;
        const { plan_id, advertisement_id } = req.body;
     
        const promotionPlan = await PromotionPlan.findOne({ _id: plan_id, status:1, deletedAt: null });

        if (!promotionPlan) {
            return res.noRecords(false, 'Promotion Plan not found!' );
        }

        const existingPlan = await PromotionPlanPurchase.findOne({ user_id, advertisement_id, plan_id, status: { $gt: 0 }, deletedAt: null }).sort({ createdAt: -1 });

        const purchaseDate = existingPlan ? moment(existingPlan.expiry_date) : moment();
        if (existingPlan) purchaseDate.add(1, 'day');
        const expiryDate = purchaseDate.clone().add(promotionPlan.duration - 1, 'days').endOf('day');

        const promotionPlanPurchase = new PromotionPlanPurchase({
            user_id,
            plan_id,
            plan_type:promotionPlan.type,
            advertisement_id,
            plan_price: promotionPlan.price,
            plan_duration: promotionPlan.duration,
            ads_balance: promotionPlan.ads_balance,
            features: promotionPlan.features,
            purchase_date: purchaseDate,
            expiry_date: expiryDate,
            status: 0
        });
        
        await promotionPlanPurchase.save();

        const razorpayOrder = await createRazorpayOrder(promotionPlanPurchase._id, promotionPlanPurchase.plan_price);

        const payment = new Payment({
            user_id,
            entity_type: 'promotion_plan',
            entity_id: promotionPlanPurchase._id,
            razorpay_order_id: razorpayOrder.id,
            razorpay_payment_id: null,
            payment_status: 'pending',
            amount: promotionPlanPurchase.plan_price,
            payment_date: new Date()
        });
        await payment.save();

        return res.successInsert(payment);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
};

 
exports.logsUserPromotionPlanPurchases = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, orderBy = 'createdAt', orderDirection = -1 } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;
        const filters = {};
        const result = await getPromotionPlanList(filters, skip, limit, orderBy, sortOrder);
       
        const total = result[0]?.total[0]?.count || 0;
        const records = result[0]?.records || [];
        return res.pagination(records, total, limit, pageNo);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
};
    

exports.promotionPlanDetails = async (req, res) => {
    try {
        const { id } = req.params;
        const filters = { _id: new mongoose.Types.ObjectId(id) };
        const result = await getPromotionPurchaseDetail(filters);
        
        if(result.length > 0) {
            return res.success(result[0]);
        }
        return res.noRecords(false, 'No Promotion Plan Found');
    } catch (error) {
        return res.someThingWentWrong(error);
    }
};

const getPromotionPlanList = async (filters = {}, skip, limit, orderBy, sortOrder) => {
    try {
       
        const result = await PromotionPlanPurchase.aggregate([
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
                    from: "promotion_plans",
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
                $lookup: {
                    from: "advertisements",
                    let: { adId: "$advertisement_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$_id", "$$adId"] } } },
                        { $project: { _id: 0 , title:1,} }, // Exclude unnecessary fields
                    ],
                    as: "advertisementsData"
                }
            },
            { $unwind: { path: '$advertisementsData', preserveNullAndEmptyArrays: true } },
            { 
                $project: { 
                    _id: 1 ,
                    userName: { $ifNull :['$userData.name',''] },
                    planName: { $ifNull :['$planData.name',''] },
                    advertisement_id:1,
                    ads_title: { $ifNull :['$advertisementsData.title',''] },
                    purchase_date:1,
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
   

const getPromotionPurchaseDetail = async (filters = {}) => {
    try {
        return await PromotionPlanPurchase.aggregate([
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
                    from: "promotion_plans",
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
                    from: "advertisements",
                    let: { adId: "$advertisement_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$_id", "$$adId"] } } },
                        { $project: { 
                            _id: 0,
                            title: 1,
                            description: 1,
                            price: 1,
                            image: 1,
                            status: 1,
                            views: 1,
                            likes: { $size: "$likes" }
                        } }
                    ],
                    as: "advertisementData"
                }
            },
            { $unwind: { path: '$advertisementData', preserveNullAndEmptyArrays: true } },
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
                    advertisement: {
                        title: { $ifNull: ['$advertisementData.title', ''] },
                        description: { $ifNull: ['$advertisementData.description', ''] },
                        price: { $ifNull: ['$advertisementData.price', 0] },
                        images: { $ifNull: ['$advertisementData.image', []] },
                        status: { $ifNull: ['$advertisementData.status', 0] },
                        views: { $ifNull: ['$advertisementData.views', 0] },
                        likes: { $ifNull: ['$advertisementData.likes', 0] }
                    },
                    purchase_date: 1,
                    plan_duration: 1,
                    plan_price: 1,
                    plan_type: 1,
                    plan_id: 1,
                    features: 1,
                    status: 1,
                    expiry_date: 1,
                    paymentStatus: { $ifNull: ['$paymentData.payment_status', 0] },
                    paymentDate: { $ifNull: ['$paymentData.payment_date', null] }
                }
            }
        ]);
    } catch (error) {
        console.error('Error:', error);
        return [];
    }
};