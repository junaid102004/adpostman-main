const {
  createRazorpayOrder,
  getActivePlanPurchase,
} = require("../helpers/planHelper");
const { Plan, PlanPurchase } = require("../models/index");
const Payment = require("../models/Payment");
const { getActivePlanWithPayment, getFreePlanWith} = require("../helpers/planHelper");
const moment = require("moment");
const mongoose = require("mongoose");
const AdsBalanceLog = require("../models/AdsBalanceLog");

exports.listPlans = async (req, res) => {
  try {
    const {
      limit = 10,
      pageNo = 1,
      query = "",
      orderBy = "createdAt",
      orderDirection = -1,
    } = req.query;
    const skip = (pageNo - 1) * limit;
    const sortOrder = orderDirection === "1" ? 1 : -1;

    const searchFilter = { deletedAt: null };

    if (query) {
      searchFilter["$or"] = [
        { type: { $regex: query, $options: "i" } },
        { "$monthly.price": { $regex: query, $options: "i" } },
        { "$monthly.duration": { $regex: query, $options: "i" } },
        { "$yearly.price": { $regex: query, $options: "i" } },
        { "$yearly.duration": { $regex: query, $options: "i" } },
      ];
    }

    const totalCount = await Plan.countDocuments(searchFilter);
    const plans = await Plan.find(searchFilter)
      .skip(skip)
      .limit(Number(limit))
      .sort({ [orderBy]: sortOrder });

    return res.pagination(plans, totalCount, limit, pageNo);
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.createPlan = async (req, res) => {
  try {
    const plan = await Plan.create(req.body);
    return res.successInsert(plan);
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.updatePlan = async (req, res) => {
  try {
    const { id } = req.params;

    const plan = await Plan.findOneAndUpdate(
      { _id: id, deletedAt: null },
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!plan) {
      return res.noRecords(false, "Plan not found!");
    }

    return res.successUpdate(plan);
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.userFeatures = async (req, res) => {
  try {
    const userId = req.admin_id; // User ID from auth middleware
    const currentDate = new Date();

    // Fetch active plan purchase for the user
    const activePurchase = await PlanPurchase.findOne({
      user_id: userId,
      status: 1, // Active status
      purchase_date: { $lte: currentDate }, // Purchased before or on current date
      expiry_date: { $gte: currentDate }, // Not expired yet
      deletedAt: null, // Not deleted
    }).sort({ purchase_date: -1 }); // Latest purchase first

    if (activePurchase) {
      // If active purchase exists, fetch the corresponding plan
      const plan = await Plan.findById(activePurchase.plan_id);
      if (!plan) {
        return res
          .status(404)
          .json({ status: false, message: "Plan not found" });
      }
      return res.json({
        status: true,
        data: plan.features, // Return plan features
      });
    }

    // If no active purchase, fallback to free plan
    const freePlan = await Plan.findOne({
      type: "free",
      status: 1,
      deletedAt: null,
    });
    if (!freePlan) {
      return res
        .status(404)
        .json({ status: false, message: "No free plan available" });
    }

    return res.json({
      status: true,
      data: freePlan.features, // Return free plan features
    });
  } catch (error) {
    console.error("Error fetching user features:", error);
    return res.status(500).json({ status: false, message: "Server error" });
  }
};

exports.purchasePlan = async (req, res) => {
  try {
    const user_id = req.admin_id;
    const { plan_id, type } = req.body;

    const plan = await Plan.findOne({
      _id: plan_id,
      status: 1,
      deletedAt: null,
    });

    if (!plan) return res.noRecords(false, "Plan not found!");

    const existingPlan = await getActivePlanWithPayment(user_id);

    if (existingPlan)
      return res.noRecords(
        false,
        "You Have Alreday Activted Plan!" + plan.name
      );

    const purchaseDate = moment().startOf("day").toDate();
    const planDuration =
      type === 1 ? plan.monthly.duration : plan.yearly.duration;
    const expiryDate = moment(purchaseDate).add(planDuration, "days").toDate();
    const planPrice = type == 1 ? plan?.monthly?.price : plan?.yearly?.price;
    if (planPrice <= 0) {
      return res.status(400).json({
        status: false,
        message: "Invalid plan price. Please select a valid plan.",
      });
    }

    const adsBalance =
      type == 1 ? plan?.monthly?.ads_balance : plan?.yearly?.ads_balance;

    const planPurchase = new PlanPurchase({
      user_id,
      plan_id,
      plan_type: plan.type,
      plan_price: planPrice,
      plan_duration: planDuration,
      duration_type: type == 1 ? "Month" : "Year",
      ads_balance: adsBalance,
      features: plan.features,
      purchase_date: purchaseDate,
      expiry_date: expiryDate,
      status: 0,
    });

    await planPurchase.save();

    let razorpayOrder = await createRazorpayOrder(planPurchase._id, planPrice);

    const payment = await Payment.create({
      user_id,
      entity_type: "membership_plan",
      entity_id: planPurchase._id,
      razorpay_order_id: razorpayOrder.id,
      razorpay_payment_id: null,
      payment_status: "pending",
      amount: planPrice,
      payment_date: new Date(),
    });

    return res.successInsert(payment);
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.userActivePlanDetails = async (req, res) => {
  try {
    const user_id = req?.admin_id;

    const activePlan = await getActivePlanWithPayment(user_id);
    
    if (!activePlan) {
       const freePlan = await getFreePlanWith(user_id);
      return res.success(freePlan);
    }

    if (activePlan) {
      return res.success(activePlan);
    }
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.listUserPlanPurchases = async (req, res) => {
  try {
    const {
      limit = 10,
      pageNo = 1,
      orderBy = "createdAt",
      orderDirection = -1,
    } = req.query;
    const skip = (pageNo - 1) * limit;
    const sortOrder = orderDirection === "1" ? 1 : -1;
    const filters = {};
    const result = await getPurchasePlanList(
      filters,
      skip,
      limit,
      orderBy,
      sortOrder
    );

    const total = result[0]?.total[0]?.count || 0;
    const records = result[0]?.records || [];
    return res.pagination(records, total, limit, pageNo);
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.mambershipPlanDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const filters = { _id: new mongoose.Types.ObjectId(id) };
    const result = await getPurchasePlanDetail(filters);
    if (result.length > 0) {
      return res.success(result[0]);
    }
    return res.noRecords(false, "No MamberShip Plan Found");
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.mambershipPlanLogs = async (req, res) => {
  try {
    const { plan_id } = req.params;
    const filters = { planPurchaseId: new mongoose.Types.ObjectId(plan_id) };
    const result = await AdsBalanceLog.find(filters);
    if (result) {
      return res.success(result);
    }
    return res.noRecords(false, "No Plan Log Found");
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

const getPurchasePlanList = async (
  filters = {},
  skip,
  limit,
  orderBy,
  sortOrder
) => {
  try {
    const result = await PlanPurchase.aggregate([
      { $match: filters },
      {
        $lookup: {
          from: "users",
          let: { userId: "$user_id" },
          pipeline: [
            { $match: { $expr: { $eq: ["$_id", "$$userId"] } } },
            { $project: { _id: 0, name: 1 } }, // Exclude unnecessary fields
          ],
          as: "userData",
        },
      },
      { $unwind: { path: "$userData", preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: "plans",
          let: { planId: "$plan_id" },
          pipeline: [
            { $match: { $expr: { $eq: ["$_id", "$$planId"] } } },
            { $project: { _id: 0, name: 1 } }, // Exclude unnecessary fields
          ],
          as: "planData",
        },
      },
      { $unwind: { path: "$planData", preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: "payments",
          let: { paymentId: "$_id" },
          pipeline: [
            { $match: { $expr: { $eq: ["$entity_id", "$$paymentId"] } } },
            { $project: { _id: 0, payment_status: 1, payment_date: 1 } }, // Exclude unnecessary fields
          ],
          as: "paymentData",
        },
      },
      { $unwind: { path: "$paymentData", preserveNullAndEmptyArrays: true } },
      {
        $project: {
          userName: { $ifNull: ["$userData.name", ""] },
          planName: { $ifNull: ["$planData.name", ""] },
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
          paymentStatus: { $ifNull: ["$paymentData.payment_status", 0] },
        },
      },
      {
        $facet: {
          total: [{ $count: "count" }],
          records: [
            ...(skip ? [{ $skip: skip }] : []),
            ...(limit ? [{ $limit: limit }] : []),
            ...(orderBy ? [{ $sort: { [orderBy]: sortOrder } }] : []),
          ],
        },
      },
    ]);

    return result;
  } catch (error) {
    console.error("Error:", error);
    return [];
  }
};

const getPurchasePlanDetail = async (filters = {}) => {
  try {
    const result = await PlanPurchase.aggregate([
      { $match: filters },
      {
        $lookup: {
          from: "users",
          let: { userId: "$user_id" },
          pipeline: [
            { $match: { $expr: { $eq: ["$_id", "$$userId"] } } },
            { $project: { _id: 0, name: 1 } }, // Exclude unnecessary fields
          ],
          as: "userData",
        },
      },
      { $unwind: { path: "$userData", preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: "plans",
          let: { planId: "$plan_id" },
          pipeline: [
            { $match: { $expr: { $eq: ["$_id", "$$planId"] } } },
            { $project: { _id: 0, name: 1 } }, // Exclude unnecessary fields
          ],
          as: "planData",
        },
      },
      { $unwind: { path: "$planData", preserveNullAndEmptyArrays: true } },
      {
        $lookup: {
          from: "payments",
          let: { paymentId: "$_id" },
          pipeline: [
            { $match: { $expr: { $eq: ["$entity_id", "$$paymentId"] } } },
            { $project: { _id: 0, payment_status: 1, payment_date: 1 } }, // Exclude unnecessary fields
          ],
          as: "paymentData",
        },
      },
      { $unwind: { path: "$paymentData", preserveNullAndEmptyArrays: true } },
      {
        $project: {
          userName: { $ifNull: ["$userData.name", ""] },
          planName: { $ifNull: ["$planData.name", ""] },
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
          paymentStatus: { $ifNull: ["$paymentData.payment_status", 0] },
        },
      },
    ]);

    return result;
  } catch (error) {
    console.error("Error:", error);
    return [];
  }
};
