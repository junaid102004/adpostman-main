// controllers/paymentController.js
const razorpay = require('../helpers/razorpay');
const crypto = require('crypto');
const { PlanPurchase } = require('../models/index');
const Payment = require('../models/Payment');
const AddOnPurchase = require('../models/AddOnPurchase');
const PromotionPlanPurchase = require('../models/PromotionPlanPurchase');
const AdsBalanceLog = require('../models/AdsBalanceLog');
const moment = require('moment');



exports.verifyPayment = async (req, res) => {
    try {
        const user_id = req.admin_id;
        const { razorpay_payment_id, razorpay_order_id, razorpay_signature } = req.body;

        const generatedSignature = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
            .update(`${razorpay_order_id}|${razorpay_payment_id}`)
            .digest('hex');

        if (generatedSignature !== razorpay_signature) {
            return res.noRecords(false, 'Invalid payment signature')
        }

        const payment = await Payment.findOne({ user_id ,razorpay_order_id });

        if (!payment)  return res.noRecords(false, 'Payment record not found');

        payment.razorpay_payment_id = razorpay_payment_id;
        payment.payment_status = 'success';
        payment.payment_date = new Date();
        await payment.save();
      
        await updatePaymentData(payment)
        return res.success([], 'Payment verified successfully');
    } catch (error) {
      
        return res.someThingWentWrong(error)
    }
};


const updatePaymentData = async (payment) => {
    try {
       

        if(payment.entity_type === 'membership_plan') {
            const purchase = await PlanPurchase.findById(payment.entity_id);
            if (purchase) {
                purchase.status = 1;
                await purchase.save();

                await AdsBalanceLog.create({
                    userId: payment.user_id,
                    plan_type: "Both",
                    planPurchaseId: purchase._id,
                    previousBalance: 0,
                    newBalance: purchase.ads_balance,
                    change: 0,
                    price: purchase.plan_price,
                    previousExpireDate:null,
                    newExpireDate: purchase.expiry_date,
                    reason: 'Purchase New Mamber Ship Plan',
                });
            }
        }

        if(payment.entity_type === 'add_on_plan') {
            const addOnPlan = await AddOnPurchase.findById(payment.entity_id)

            if (addOnPlan) {
                const currentDate = new Date();
                const activePurchase = await PlanPurchase.findOne({
                    user_id: payment.user_id,
                    plan_type: { $ne: 'free' },
                    status: 1,
                    purchase_date: { $lte: currentDate },
                    expiry_date: { $gte: currentDate },
                    deletedAt: null
                }).sort({ purchase_date: -1 });
                if (activePurchase) {
                    const isAdsPlan = addOnPlan?.plan_type === 'ads';
                    const previousAdsBalance = isAdsPlan ? activePurchase.ads_balance : 0;
                    const previousDurationBalance = isAdsPlan ? 0 : activePurchase.plan_duration;
                    const previousExpireDate = isAdsPlan ? null : activePurchase.expiry_date;

                    const adsChange = isAdsPlan ? addOnPlan?.ads_balance || 0 : 0;
                    const durationChange = isAdsPlan ? 0 : addOnPlan?.plan_duration || 0;
                    const newAdsBalance = previousAdsBalance + adsChange;
                    const newDurationBalance = previousDurationBalance + durationChange;
                
                    let expiryDate = null;

                    if (isAdsPlan) {
                        activePurchase.ads_balance = newAdsBalance;
                    } else {
                        activePurchase.plan_duration = newDurationBalance;
                        expiryDate = moment(activePurchase.purchase_date).add(newDurationBalance, 'days').toDate();
                        activePurchase.expiry_date = expiryDate;
                    }
                    await activePurchase.save();

                    await AdsBalanceLog.create({
                        userId: payment.user_id,
                        plan_type: addOnPlan?.plan_type,
                        planPurchaseId: activePurchase._id,
                        previousBalance: previousAdsBalance,
                        newBalance: newAdsBalance,
                        change: adsChange,
                        price: addOnPlan.plan_price,
                        previousExpireDate,
                        newExpireDate: expiryDate,
                        reason: 'Add-on Plan purchase',
                    });
                }
            }
        }
    
        if(payment?.entity_type === 'promotion_plan') {
            const PromotionPlan = await PromotionPlanPurchase.findOne({ _id: payment.entity_id });
            if (PromotionPlan) {
                PromotionPlan.status = 1;
                await PromotionPlan.save();
            }
        }
    } catch (error) {
       console.log(error)
        throw new Error(error.message);
    }
};

exports.handleWebhook = async (req, res) => {
    const signature = req.headers['x-razorpay-signature'];
    const body = req.body;

    // Validate webhook signature
    const isValid = razorpay.validateWebhookSignature(
        JSON.stringify(body),
        signature,
        process.env.RAZORPAY_WEBHOOK_SECRET
    );

    if (!isValid) return res.status(401).send('Invalid signature');

    try {
        switch (body.event) {
            case 'payment.captured':
                await Payment.updateOne(
                    { razorpay_order_id: body.payload.payment.entity.order_id },
                    {
                        payment_status: 'success',
                        payment_date: new Date()
                    }
                );
                break;

            case 'payment.failed':
                await Payment.updateOne(
                    { razorpay_order_id: body.payload.payment.entity.order_id },
                    {
                        payment_status: 'failed',
                        payment_date: new Date()
                    }
                );
                break;

            default:
                console.log('Unhandled event:', body.event);
        }
    } catch (error) {
        console.error('Webhook error:', error);
    }

    res.status(200).send('OK');
};


exports.getAllRecentTransactions = async (req, res) => {
    try {
        const user_id = req.admin_id;

        // Fetch all recent transactions for the user
        const recentTransactions = await Payment.find({ user_id })
        // .sort({ payment_date: -1 })
        // .select('razorpay_order_id razorpay_payment_id payment_date amount payment_status')
        // .exec();


        if (!recentTransactions || recentTransactions.length === 0) {
            return res.status(404).json({ error: 'No recent transactions found for the user' });
        }

        // Format the transactions
        const transactions = recentTransactions.map(transaction => {
            const formattedDate = transaction.payment_date
                ? transaction.payment_date.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })
                : 'N/A';
            const formattedTime = transaction.payment_date
                ? transaction.payment_date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
                : 'N/A';

            return {
                order: transaction.razorpay_order_id,
                transactionId: transaction.razorpay_payment_id || 'N/A',
                dateTime: `${formattedDate} | ${formattedTime}`,
                price: transaction.amount,
                status: transaction.payment_status,
            };
        });
        return res.success(transactions);
    } catch (error) {
        console.error('Error fetching recent transactions:', error);
        return res.status(500).json({ error: 'Failed to fetch recent transactions', details: error.message });
    }
};