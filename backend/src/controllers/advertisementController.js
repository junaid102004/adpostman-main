const AdvertisementModel = require('../models/Advertisement');
const AdvertisementPreview = require('../models/AdvertisementPreview');
const { getAdsOption } = require('../helpers/helper')
const { convertToSlug, generateSerise } = require('../helpers/string')
const LableModel = require('../models/Label');
const Storage = require('../helpers/storage.js');
const mongoose = require('mongoose');
const { getActivePlanPurchase } = require('../helpers/planHelper');
const { PlanPurchase } = require('../models');
const AdsBalanceLog = require('../models/AdsBalanceLog');

exports.create = async (req, res) => {
    try {
        const data = req.body;

        if (req.files?.image?.[0]?.filename) {
            data.image = req.files.image.map(file => file.filename);
        }

        if (req.files?.attachments?.[0]?.filename) {
            data.attachments = req.files.attachments[0].filename;
        }

        data.slug = convertToSlug(data.title)
        const lastAdvertisement = await AdvertisementModel.findOne().sort({ uniqueId: -1 }).select("uniqueId");
        const lastUniqueId = lastAdvertisement ? lastAdvertisement.uniqueId : null;
        data.uniqueId = generateSerise(lastUniqueId)
        data.slug = convertToSlug(data.title)

        if (Array.isArray(data.advertisement_tag)) {
            data.advertisement_tag = await Promise.all(data.advertisement_tag.map(async (tag) => ({
                id: tag || null,
                name: await getAdsOption('tag', tag) || ''
            })));
        }

        if (data?.hour_type == "true") {
            data.hour_type = "selected";
            let hours = data.opening_hours
            data.opening_hours = Object.keys(hours).map(day => {
                const dayData = hours[day];
                return { day, open: dayData.open, close: dayData.close, enabled: dayData.enabled || false };
            });
        } else {
            delete data.opening_hours
            data.hour_type = "alwas";
        }

        let result = await AdvertisementModel.create(data);
        return res.successInsert(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.list_json = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'createdAt', orderDirection = -1 } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        const searchFilter = {};
        searchFilter["$and"] = [{ deletedAt: null }];

        if (query) {
            searchFilter["$or"] = [];
            searchFilter["$or"].push(
                { title: { $regex: query, $options: 'i' } },
                // { advertisement_tag: { $regex: query, $options: 'i' } },
            );
        }
        const userId = req.admin_id;
        const totalCount = await AdvertisementModel.countDocuments(searchFilter);
        // Fetch banners with pagination, sorting, and filtering
        const advertisement = await AdvertisementModel.find(searchFilter)
            .populate({ path: 'owner_id', select: 'slug email name profile mobile' })
            .populate({ path: 'category_id', select: 'slug name image' })
            .populate({ path: 'ad_label', select: 'name' })
            .populate({ path: 'condition', select: 'name' })
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        const responseData = advertisement.map(ad => ({
            ...ad.toObject(),
            isLiked: ad.likes.includes(userId)
        }));

        return res.pagination(responseData, totalCount, limit, pageNo);

    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.list = async (req, res) => {
    try {
        const advertisement = await AdvertisementModel.find({ deletedAt: null });
        if (!advertisement.length) return res.noRecords();
        return res.success(advertisement);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.edit = async (req, res) => {
    try {
        const { id, slug } = req.params;
        const where = { deletedAt: null, ...(id ? { _id: id } : { slug }) };
        const advertisement = await AdvertisementModel.findOne(where);
        if (!advertisement) return res.noRecords();
        return res.success(advertisement);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.update = async (req, res) => {
    try {
        const { id } = req.params;
        const data = { ...req.body };
        delete data.image
        delete data.attachments

        const advertisement = await AdvertisementModel.findById(id);
        if (!advertisement) return res.noRecords();

        let images = req.files["image[]"]?.[0]?.filename ? req.files["image[]"] : []
        if (images.length) {
            if (advertisement.image && advertisement.image.length > 0) {
                for (const file of advertisement.image) {
                    await Storage.deleteFile(file);
                }
            }
            data.image = images.map(file => file.filename);
        }

        if (req.files?.attachments?.[0]?.filename) {
            if (advertisement.attachments) {
                await Storage.deleteFile(advertisement.attachments);
            }
            data.attachments = req.files.attachments[0].filename;
        }

        if (Array.isArray(data.advertisement_tag)) {
            data.advertisement_tag = await Promise.all(data.advertisement_tag.map(async (tag) => ({
                id: tag || null,
                name: await getAdsOption('tag', tag) || ''
            })));
        }

        if (data?.hour_type == "true") {
            data.hour_type = "selected";
            let hours = data.opening_hours
            data.opening_hours = Object.keys(hours).map(day => {
                const dayData = hours[day];
                return { day, open: dayData.open, close: dayData.close, enabled: dayData.enabled || false };
            });
        } else {
            data.opening_hours = []
            data.hour_type = "alwas";
        }
        data.slug = convertToSlug(data.title)
        const result = await advertisement.updateOne(data);
        return res.successUpdate(result);
    } catch (error) {
        console.log(error)
        return res.someThingWentWrong(error);
    }
}

exports.getAdvertisement = async (req, res) => {
    try {
        const { id, slug } = req.params;
        const where = { deletedAt: null, ...(id ? { _id: id } : { slug }) };
        const advertisement = await AdvertisementModel.findOne(where)
            .populate([
                { path: 'owner_id', select: 'slug email name profile mobile' },
                { path: 'category_id', select: 'slug name image' },
                { path: 'country', select: 'name' },
                { path: 'state', select: 'name' },
                { path: 'city', select: 'name' },
                { path: 'currency', select: 'name' },
                { path: 'price_unit', select: 'name' },
                { path: 'condition', select: 'name' },
                { path: 'ad_label', select: 'name' }
            ]);
        if (!advertisement) return res.noRecords();
        return res.success(advertisement);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.getAdvertisementList = async (req, res) => {

    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'createdAt', orderDirection = -1, is_feature, category_id, country_id, state_id, city_id, userId } = req.query;
        const { anyId } = req.params;

        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        const searchFilter = {
            $and: [{ deletedAt: null }]
        };

        if (query) {
            searchFilter.$and.push({
                $or: [
                    { title: { $regex: query, $options: 'i' } },
                    { "advertisement_tag.name": { $regex: query, $options: 'i' } }
                    // { advertisement_tag: { $regex: query, $options: 'i' } }
                ]
            });
        }

        // ✅ Validate ObjectId or Numeric ID
        const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);
        const isValidNumericId = (id) => !isNaN(id) && id.trim() !== '';

        if (anyId) {
            if (isValidObjectId(anyId)) {
                searchFilter.$and.push({
                    $or: [
                        { "owner_id._id": new mongoose.Types.ObjectId(anyId) },
                        { category_id: new mongoose.Types.ObjectId(anyId) }
                    ]
                });
            } else if (isValidNumericId(anyId)) {
                searchFilter.$and.push({
                    $or: [
                        { country_id: Number(anyId) },
                        { state_id: Number(anyId) },
                        { city_id: Number(anyId) }
                    ]
                });
            }
        }

        // if (req.admin_id && isValidObjectId(req.admin_id)) {
        //     searchFilter.$and.push({ owner_id: req.admin_id });
        // }

        const filterFields = { category_id, country_id, state_id, city_id };

        Object.keys(filterFields).forEach((field) => {
            if (filterFields[field] && filterFields[field] !== "all") {
                const idsArray = Array.isArray(filterFields[field])
                    ? filterFields[field]
                    : filterFields[field].split(",");
                const validIds = idsArray.filter(id => isValidObjectId(id) || isValidNumericId(id));

                if (validIds.length > 0) {
                    if (!searchFilter.$or) {
                        searchFilter.$or = [];
                    }
                    searchFilter.$or.push({ [field]: { $in: validIds } });
                }
            }
        });

        if (is_feature) {
            searchFilter.$and.push({ "promotionPlan.plan_type": is_feature });
        }

        const result = await getAdvertisementList(searchFilter, skip, limit, orderBy, sortOrder);
        const total = result[0]?.total[0]?.count || 0;
        const records = result[0]?.records || [];
        return res.pagination(records, total, limit, pageNo);

    } catch (error) {
        console.log('error', error)
        return res.someThingWentWrong(error);
    }
}


// exports.getAdvertisementList = async (req, res) => {

//     try {
//         const { limit = 10, pageNo = 1, query = '', orderBy = 'createdAt', orderDirection = -1, is_feature, category_id, country_id, state_id, city_id, userId } = req.query;
//         const { anyId } = req.params;

//         const skip = (pageNo - 1) * limit;
//         const sortOrder = orderDirection === '1' ? 1 : -1;

//         const searchFilter = {
//             $and: [{ deletedAt: null }]
//         };

//         if (query) {
//             searchFilter.$and.push({
//                 $or: [
//                     { title: { $regex: query, $options: 'i' } },
//                     { "advertisement_tag.name": { $regex: query, $options: 'i' } }
//                     // { advertisement_tag: { $regex: query, $options: 'i' } }
//                 ]
//             });
//         }

//         // ✅ Validate ObjectId or Numeric ID
//         const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);
//         const isValidNumericId = (id) => !isNaN(id) && id.trim() !== '';

//         if (anyId) {
//             if (isValidObjectId(anyId)) {
//                 searchFilter.$and.push({
//                     $or: [
//                         { owner_id: new mongoose.Types.ObjectId(anyId) },
//                         { category_id: new mongoose.Types.ObjectId(anyId) }
//                     ]
//                 });
//             } else if (isValidNumericId(anyId)) {
//                 searchFilter.$and.push({
//                     $or: [
//                         { country_id: Number(anyId) },
//                         { state_id: Number(anyId) },
//                         { city_id: Number(anyId) }
//                     ]
//                 });
//             }
//         }

//         if (req.admin_id && isValidObjectId(req.admin_id)) {
//             searchFilter.$and.push({ owner_id: req.admin_id });
//         }

//         const filterFields = { category_id, country_id, state_id, city_id };

//         Object.keys(filterFields).forEach((field) => {
//             if (filterFields[field] && filterFields[field] !== "all") {
//                 const idsArray = Array.isArray(filterFields[field]) 
//                     ? filterFields[field] 
//                     : filterFields[field].split(",");

//                 // Filter only valid ObjectIds or numeric IDs
//                 const validIds = idsArray.filter(id => isValidObjectId(id) || isValidNumericId(id));

//                 if (validIds.length > 0) {
//                     if (!searchFilter.$or) {
//                         searchFilter.$or = [];
//                     }
//                     searchFilter.$or.push({ [field]: { $in: validIds } });
//                 }
//             }
//         });

//         if (is_feature) {
//             searchFilter.$and.push({ is_feature: parseInt(is_feature) });
//         }


//         const totalCount = await AdvertisementModel.countDocuments(searchFilter);


//         // Fetch banners with pagination, sorting, and filtering
//         const advertisement = await AdvertisementModel.find(searchFilter)
//             .populate({ path: 'owner_id', select: 'slug email name profile mobile' })
//             .populate({ path: 'category_id', select: 'slug name image' })
//             .populate({ path: 'country', select: 'name' })
//             .populate({ path: 'state', select: 'name' })
//             .populate({ path: 'city', select: 'name' })
//             .populate({ path: 'ad_label', select: 'name' })
//             .skip(skip)
//             .limit(Number(limit))
//             .sort({ [orderBy]: sortOrder });

//         const advertisementWithLabel = await Promise.all(
//             advertisement.map(async (ad) => {
//                 const dynamicLabel = await ad.getDynamicLabel();
//                 return {
//                     ...ad.toObject(),
//                     dynamicLabel,
//                     isLiked: ad.likes.includes(userId)
//                 };
//             })
//         );
//         return res.pagination(advertisementWithLabel, totalCount, limit, pageNo);

//     } catch (error) {
//         console.log('error', error)
//         return res.someThingWentWrong(error);
//     }
// }

exports.createAdvertisementPreview = async (req, res) => {
    try {
        const userId = req.admin_id; //
        const { step = 1, id } = req.params;
        const data = req.body; //

        const planPurchase = await getActivePlanPurchase(userId);
        const features = planPurchase.features;

        if (planPurchase.ads_balance <= 0) {
            return res.status(403).json({ error: 'Insufficient ad posting balance' });
        }
        const { description, advertisement_tag, image, attachments, video } = data;
        if (step === '3') {
            const wordCount = description?.trim().split(/\s+/).length || 0;
            const descLimit = features.get('description_words_limit')?.value || 0;
            if (wordCount > descLimit) {
                return res.status(400).json({ error: `Description exceeds ${descLimit} words` });
            }

            const tagLimit = features.get('tag_limit')?.value || 0;
            if (advertisement_tag?.length > tagLimit) {
                return res.status(400).json({ error: `Tag limit exceeded: max ${tagLimit}` });
            }
        }
        else if (step === '4') {
            const imageLimit = features.get('image_upload_limit')?.value || 0;
            if (image?.length > imageLimit) {
                return res.status(400).json({ error: `Image upload limit exceeded: max ${imageLimit}` });
            }

            const attachmentLimit = features.get('attachment')?.value || 0;
            if (attachments?.length > attachmentLimit) {
                return res.status(400).json({ error: `Attachment limit exceeded: max ${attachmentLimit}` });
            }

            if (features.get('video_url')?.value === 0 && video) {
                return res.status(400).json({ error: 'Video URL not allowed in your plan' });
            }
        }
        let advertisement;
        if (id) {
            advertisement = await AdvertisementPreview.findById(id);
            if (!advertisement) {
                return res.status(404).json({ status: false, message: "Advertisement not found." });
            }
        } else {
            if (parseInt(step) !== 1) {
                return res.status(400).json({ status: false, message: "Invalid request: ID is required for steps other than 1." });
            }
            const lastAdvertisement = await AdvertisementPreview.findOne().sort({ uniqueId: -1 }).select("uniqueId");
            const lastUniqueId = lastAdvertisement ? lastAdvertisement.uniqueId : null;
            advertisement = new AdvertisementPreview({
                uniqueId: generateSerise(lastUniqueId)
            });
        }
        advertisement.step = step;

        switch (parseInt(step)) {
            case 1:
                const { category_id, mainCategory, SubCategory, ChildCategory, category, other } = req.body;
                if (other != 1) advertisement.category_id = category_id;
                advertisement.ChildCategory = ChildCategory || null;
                advertisement.mainCategory = mainCategory || null;
                advertisement.SubCategory = SubCategory || null;
                advertisement.owner_id = req.admin_id;
                advertisement.category = category;
                advertisement.other = other;
                break;

            case 2:
                const { country_id, state_id, city_id } = req.body;
                advertisement.country_id = country_id;
                advertisement.state_id = state_id;
                advertisement.city_id = city_id;
                break;

            case 3:
                const { title, description, advertisement_tag, pricing, price_type, currency, price_unit, price, minPrice, maxPrice, ad_label, condition, hour_type, opening_hours } = req.body;
                advertisement.title = title;
                advertisement.description = description;

                if (Array.isArray(advertisement_tag)) {
                    advertisement.advertisement_tag = await Promise.all(advertisement_tag.map(async (tag) => ({
                        id: tag || null,
                        name: await getAdsOption('tag', tag) || ''
                    })));
                }

                advertisement.pricing = pricing;
                advertisement.price_type = price_type;
                advertisement.currency = currency;
                advertisement.price_unit = price_unit;
                advertisement.price = price;
                advertisement.minPrice = minPrice;
                advertisement.maxPrice = maxPrice;
                advertisement.ad_label = ad_label;
                advertisement.condition = condition;
                advertisement.hour_type = hour_type
                advertisement.opening_hours = opening_hours;

                break;

            case 4:
                const { video, } = req.body;
                if (req.files?.image?.[0]?.filename) {
                    if (advertisement.image && advertisement.image.length > 0) {
                        for (const file of advertisement.image) {
                            await Storage.deleteFile(file);
                        }
                    }
                    // console.log("req.files", req.files)
                    advertisement.image = req.files.image.map(file => file.filename);
                }

                if (req.files?.attachments?.[0]?.filename) {
                    if (advertisement.attachments) {
                        await Storage.deleteFile(advertisement.attachments);
                    }
                    advertisement.attachments = req.files.attachments[0].filename;
                }

                advertisement.video = video || "";
                break;

            case 5:
                const { name, email, website, phone, whatsapp, phone_code, social_profile, address, zip, lat, long } = req.body;
                advertisement.name = name || "";
                advertisement.email = email || "";
                advertisement.website = website || "";
                advertisement.phone = phone || "";
                advertisement.whatsapp = whatsapp || "";
                advertisement.phone_code = phone_code || "";
                advertisement.social_profile = social_profile;
                advertisement.address = address || "";
                advertisement.zip = zip || "";
                advertisement.lat = lat || "";
                advertisement.long = long || "";
                break;
            case 6:
                advertisement.status = 1
                break;
            default:
                return res.status(400).json({ message: "Invalid step value." });
        }

        await advertisement.save();

        if (parseInt(step) === 6) {
            const finalAdvertisement = new AdvertisementModel({
                ...advertisement.toObject(),
                slug: convertToSlug(advertisement.title),
            });
            await finalAdvertisement.save();

            if (planPurchase._id) {
                const previousBalance = planPurchase.ads_balance;
                const newBalance = previousBalance - 1;

                await PlanPurchase.updateOne(
                    { _id: planPurchase._id },
                    { $inc: { ads_balance: -1 } }
                );

                const logEntry = new AdsBalanceLog({
                    userId: userId,
                    planPurchaseId: planPurchase._id,
                    previousBalance: previousBalance,
                    newBalance: newBalance,
                    change: -1,
                    reason: 'Advertisement created',
                });
                await logEntry.save();

                return res.successInsert(finalAdvertisement);
            }
        }
        return res.successInsert(advertisement);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
};

exports.getAdvertisementPreview = async (req, res) => {

    try {
        const { id } = req.params;
        const { status = 0 } = req.query;
        const criteria = id ? { _id: new mongoose.Types.ObjectId(id) } : { owner_id: req.admin_id, status };
        // const record = await AdvertisementPreview.findOne(criteria);
        const aggregate = getAdvertisementAggregate(criteria)
        const record = await AdvertisementPreview.aggregate(aggregate);

        if (record.length == 0) return res.noRecords();
        return res.success(record?.[0]);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
};

exports.getlabel = async (req, res) => {
    try {
        const labels = await LableModel.find();
        if (!labels) return res.noRecords();
        return res.success(labels);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.getFavoritesAds = async (req, res) => {

    try {
        const { limit = 10, pageNo = 1, query = '', orderBy, orderDirection = -1, } = req.query;
        const { userId } = req.params
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        const matchStage = { deletedAt: null };
        if (query) {
            matchStage.$or = [
                { title: { $regex: query, $options: 'i' } },
                { advertisement_tag: { $regex: query, $options: 'i' } }
            ];
        }
        if (req.admin_id) {
            matchStage.likes = req.admin_id;
        }
        const params = { skip, limit, orderBy, sortOrder, userId }
        const aggregation = aggregationPipeline(matchStage, params)

        const totalCount = await AdvertisementModel.countDocuments(matchStage);

        const advertisementWithLabel = await AdvertisementModel.aggregate(aggregation);

        return res.pagination(advertisementWithLabel, totalCount, limit, pageNo);

    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.advertisementCount = async (req, res) => {
    try {
        const userId = req.admin_id;
        const currentDate = new Date();

        const currentPlan = await PlanPurchase.findOne({
            user_id: userId,
            status: 1,
            plan_type: { $ne: 'free' },
            purchase_date: { $lte: currentDate },
            $or: [
                { expiry_date: { $gte: currentDate } },
                { expiry_date: null }
            ],
            deletedAt: null
        }).sort({ purchase_date: -1 });

        if (!currentPlan) {
            return res.status(404).json({ error: 'No active plan found' });
        }

        const liveAds = await AdvertisementModel.countDocuments({ owner_id: userId, status: 1, deletedAt: null });

        const advertisementCounts = {
            totalAds: currentPlan.ads_balance,
            liveAds: liveAds
        };

        return res.success(advertisementCounts);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

function getAdvertisementAggregate(criteria) {
    return [
        { $match: criteria },
        {
            $lookup: {
                from: "categories",
                let: { categoryId: "$category_id" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$_id", "$$categoryId"] } } },
                ],
                as: "category"
            },

        },
        { "$unwind": { "path": "$category", "preserveNullAndEmptyArrays": true } },
        {
            $lookup: {
                from: "countries",
                let: { countryId: "$country_id" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$id", "$$countryId"] } } },
                    { $project: { _id: 0, name: 1 } },
                ],
                as: "countries"
            }
        },
        {
            $lookup: {
                from: "states",
                let: { stateId: "$state_id" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$id", "$$stateId"] } } },
                    { $project: { _id: 0, name: 1 } },
                ],
                as: "states"
            }
        },
        {
            $lookup: {
                from: "cities",
                let: { cityId: "$city_id" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$id", "$$cityId"] } } },
                    { $project: { _id: 0, name: 1 } },
                ],
                as: "cities"
            }
        },
        {
            $lookup: {
                from: "currencies",
                let: { currencyId: "$currency" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$_id", "$$currencyId"] } } },
                    { $project: { _id: 0, name: 1 } },
                ],
                as: "currencies"
            }
        },
        {
            $lookup: {
                from: "priceunits",
                let: { priceUnit: "$price_unit" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$_id", "$$priceUnit"] } } },
                    { $project: { _id: 0, name: 1 } },
                ],
                as: "priceUnit"
            }
        },
        {
            $lookup: {
                from: "conditions",
                let: { conditionID: "$condition" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$_id", "$$conditionID"] } } },
                    { $project: { _id: 0, name: 1 } },
                ],
                as: "conditions"
            }
        },
        {
            $addFields: {
                category: "$category",
                countries: { $arrayElemAt: ["$countries", 0] },
                states: { $arrayElemAt: ["$states", 0] },
                cities: { $arrayElemAt: ["$cities", 0] },
                currencies: { $arrayElemAt: ["$currencies", 0] },
                priceUnit: { $arrayElemAt: ["$priceUnit", 0] },
                conditions: { $arrayElemAt: ["$conditions", 0] },
                // ad_labels: { $arrayElemAt: ["$ad_labels", 0] },
                attachments: {
                    $concat: [process.env.BASEURL, "/uploads/advertisement/", "$attachments"]
                },
                image: {
                    $map: {
                        input: "$image",
                        as: "img",
                        in: { $concat: [process.env.BASEURL, "/uploads/advertisement/", "$$img"] }
                    }
                }
            }
        }
    ];
}

function aggregationPipeline(matchStage, params) {
    return [
        { $match: matchStage },
        {
            $lookup: {
                from: 'users',
                localField: 'owner_id',
                foreignField: '_id',
                as: 'ownerDetails'
            }
        },
        { $unwind: { path: '$ownerDetails', preserveNullAndEmptyArrays: true } },
        {
            $lookup: {
                from: 'categories',
                localField: 'category_id',
                foreignField: '_id',
                as: 'categoryDetails'
            }
        },
        { $unwind: { path: '$categoryDetails', preserveNullAndEmptyArrays: true } },
        {
            $lookup: {
                from: 'countries',
                localField: 'country',
                foreignField: '_id',
                as: 'countryDetails'
            }
        },
        { $unwind: { path: '$countryDetails', preserveNullAndEmptyArrays: true } },
        {
            $lookup: {
                from: 'states',
                localField: 'state',
                foreignField: '_id',
                as: 'stateDetails'
            }
        },
        { $unwind: { path: '$stateDetails', preserveNullAndEmptyArrays: true } },
        {
            $lookup: {
                from: 'cities',
                localField: 'city',
                foreignField: '_id',
                as: 'cityDetails'
            }
        },
        { $unwind: { path: '$cityDetails', preserveNullAndEmptyArrays: true } },
        {
            $lookup: {
                from: 'ad_labels',
                localField: 'ad_label',
                foreignField: '_id',
                as: 'adLabelDetails'
            }
        },
        { $unwind: { path: '$adLabelDetails', preserveNullAndEmptyArrays: true } },
        {
            $addFields: {
                isLiked: { $in: [params?.userId, '$likes'] },
                attachments: {
                    $concat: [process.env.BASEURL, "/uploads/advertisement/", "$attachments"]
                },
                image: {
                    $map: {
                        input: "$image",
                        as: "img",
                        in: { $concat: [process.env.BASEURL, "/uploads/advertisement/", "$$img"] }
                    }
                }
            },

        },
        { $sort: { [params.orderBy]: params.sortOrder } },
        { $skip: params.skip },
        { $limit: Number(params.limit) }
    ]
}

const getAdvertisementList = async (matchStage = {}, skip, limit, orderBy, sortOrder, userId = null) => {
    try {

        const result = await AdvertisementModel.aggregate([

            {
                $lookup: {
                    from: "users",
                    let: { ownerId: "$owner_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$_id", "$$ownerId"] } } },
                        {
                            $project:
                            {
                                slug: 1,
                                email: 1,
                                name: 1,
                                mobile: 1,
                                profile: {
                                    $concat: [process.env.BASEURL, "/uploads/customer/", "$profile"]
                                },
                            }
                        },
                    ],
                    as: "owner_id"
                }
            },
            { $unwind: { path: '$owner_id', preserveNullAndEmptyArrays: true } },
            {
                $lookup: {
                    from: "categories",
                    let: { categoryId: "$category_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$_id", "$$categoryId"] } } },
                        {
                            $project:
                            {
                                slug: 1,
                                name: 1,
                                image: {
                                    $concat: [process.env.BASEURL, "/uploads/category/", "$image"]
                                },
                            }
                        },
                    ],
                    as: "category_id"
                }
            },
            { $unwind: { path: '$category_id', preserveNullAndEmptyArrays: true } },
            {
                $lookup: {
                    from: "countries",
                    let: { countryId: "$country_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$id", "$$countryId"] } } },
                        { $project: { name: 1, image: 1, } },
                    ],
                    as: "country"
                }
            },
            { $unwind: { path: '$country', preserveNullAndEmptyArrays: true } },
            {
                $lookup: {
                    from: "states",
                    let: { stateId: "$state_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$id", "$$stateId"] } } },
                        { $project: { name: 1, image: 1, } },
                    ],
                    as: "state"
                }
            },
            { $unwind: { path: '$state', preserveNullAndEmptyArrays: true } },
            {
                $lookup: {
                    from: "cities",
                    let: { cityId: "$city_id" },
                    pipeline: [
                        { $match: { $expr: { $eq: ["$id", "$$cityId"] } } },
                        { $project: { name: 1, image: 1, } },
                    ],
                    as: "city"
                }
            },
            { $unwind: { path: '$city', preserveNullAndEmptyArrays: true } },
            {
                $lookup: {
                    from: 'ad_labels',
                    localField: 'ad_label',
                    foreignField: '_id',
                    as: 'adLabelDetails'
                }
            },
            { $unwind: { path: '$adLabelDetails', preserveNullAndEmptyArrays: true } },
            {
                $lookup: {
                    from: "promotionplanpurchases",
                    let: { ownerId: "$owner_id._id", adId: "$_id" },
                    pipeline: [
                        {
                            $match: {
                                $expr: {
                                    $and: [
                                        { $eq: ["$user_id", "$$ownerId"] },
                                        { $eq: ["$advertisement_id", "$$adId"] },
                                        { $eq: ["$status", 1] }, // Example condition
                                        { $lte: ["$purchase_date", new Date()] }, // Example condition
                                        { $gte: ["$expiry_date", new Date()] } // Example condition
                                    ]
                                }
                            }
                        },
                        { $project: { plan_type: 1, plan_price: 1, } },
                    ],
                    as: "promotionPlan"
                }
            },

            {
                $addFields: {
                    isLiked: { $in: [userId, '$likes'] },

                    attachments: {
                        $concat: [process.env.BASEURL, "/uploads/advertisement/", "$attachments"]
                    },
                    image: {
                        $map: {
                            input: "$image",
                            as: "img",
                            in: { $concat: [process.env.BASEURL, "/uploads/advertisement/", "$$img"] }
                        }
                    }
                },

            },
            { $match: matchStage },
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





