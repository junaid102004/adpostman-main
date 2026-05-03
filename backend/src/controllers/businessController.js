const BusinesseModel = require("../models/Business");
const Storage = require("../helpers/storage.js");
const BusinessPreview = require("../models/BusinessPreview");
const { getAdsOption } = require("../helpers/helper");
const { convertToSlug, generateBusinessId } = require("../helpers/string");
const mongoose = require("mongoose");

exports.create = async (req, res) => {
  try {
    const data = req.body;
    if (req.files?.logo?.[0]?.filename) data.logo = req.files?.logo?.[0]?.filename;

    if (req.files?.banner?.[0]?.filename) data.banner = req.files.banner[0].filename;

    let gallery = req.files["gallery[]"]?.[0]?.filename ? req.files["gallery[]"] : [];
    if (gallery.length) data.gallery = gallery.map((file) => file.filename);

    if (Array.isArray(data.business_tag)) {
      data.business_tag = await Promise.all(
        data.business_tag.map(async (tag) => ({
          id: tag || null,
          name: (await getAdsOption("tag", tag)) || "",
        }))
      );
    }

    if (data?.hour_type == "true") {
      data.hour_type = "selected";
      let hours = data.opening_hours;
      data.opening_hours = Object.keys(hours).map((day) => {
        const dayData = hours[day];
        return { day, open: dayData.open, close: dayData.close, enabled: dayData.enabled || false };
      });

      const lastbusiness = await BusinesseModel.findOne()
        .sort({ uniqueId: -1 })
        .select("uniqueId");

      const lastUniqueId = lastbusiness ? lastbusiness.uniqueId : null;
      data.uniqueId = generateBusinessId(lastUniqueId);

    } else {
      data.opening_hours = [];
      data.hour_type = "alwas";
    }

    data.slug = convertToSlug(data.business_name);
    let result = await BusinesseModel.create(data);
    return res.successInsert(result);
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.list_json = async (req, res) => {
  try {
    const { limit = 10, pageNo = 1, query = "", orderBy = "createdAt", orderDirection = -1, is_feature, category_id, country_id, state_id, city_id, userId } = req.query;
    const { anyId } = req.params;
    const skip = (pageNo - 1) * limit;
    const sortOrder = orderDirection === "1" ? 1 : -1;


    const searchFilter = { deletedAt: null };
    let objectId = null;
    if (mongoose.Types.ObjectId.isValid(anyId)) {
      objectId = new mongoose.Types.ObjectId(anyId);
    }
    const numericId = !isNaN(anyId) ? Number(anyId) : null;

    const orConditions = [];

    if (query) {
      orConditions.push(
        { business_name: { $regex: query, $options: "i" } },
        { business_tag: { $regex: query, $options: "i" } },
        { email: { $regex: query, $options: "i" } },
        { mobile: { $regex: query, $options: "i" } }
      );
    }

    if (anyId) {
      orConditions.push(
        { owner_id: objectId },
        { category_id: objectId },
        { country_id: numericId },
        { state_id: numericId },
        { city_id: numericId }
      );
    }

    if (orConditions.length > 0) {
      searchFilter["$or"] = orConditions;
    }

    const filterFields = { category_id, country_id, state_id, city_id };

    Object.keys(filterFields).forEach((field) => {
      if (filterFields[field] && filterFields[field] !== "all") {
        const idsArray = Array.isArray(filterFields[field])
          ? filterFields[field]
          : filterFields[field].split(",");
        const validIds = idsArray.filter(
          (id) => mongoose.Types.ObjectId.isValid(id) || !isNaN(id)
        );

        if (validIds.length > 0) {
          searchFilter[field] = { $in: validIds };
        }
      }
    });

    if (is_feature) searchFilter["is_feature"] = parseInt(is_feature);

    const totalCount = await BusinesseModel.countDocuments(searchFilter);
    // Fetch banners with pagination, sorting, and filtering
    const business = await BusinesseModel.find(searchFilter)
      .populate({ path: "owner_id", select: "name mobile email" })
      .populate({ path: "country", select: "name" })
      .populate({ path: "state", select: "name" })
      .populate({ path: "city", select: "name" })
      .populate({ path: "category_id", select: "name" })
      .skip(skip)
      .limit(Number(limit))
      .sort({ [orderBy]: sortOrder });
    // console.log("userId",userId)
    const responseData = business.map(ad => ({
      ...ad.toObject(),
      isLiked: ad.likes.includes(userId)
    }));
    return res.pagination(responseData, totalCount, limit, pageNo);
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.list = async (req, res) => {
  try {
    const business = await BusinesseModel.find({ deletedAt: null });
    if (!business.length) return res.noRecords();
    return res.success(business);
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.businessDroplist = async (req, res) => {
  try {

    const businesses = await BusinesseModel.aggregate([
      { $match: { deletedAt: null } },
      { $project: { id: "$_id", name: "$business_name" } }
    ]);

    if (!businesses.length) return res.noRecords();

    return res.success(businesses);
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const data = { ...req.body };
    delete data.logo;
    delete data.banner;
    delete data.gallery;
    delete data.attachments;

    const business = await BusinesseModel.findById(id);
    if (!business) return res.noRecords();

    if (req.files?.logo?.[0]?.filename) {
      if (business.logo) await Storage.deleteFile(business.logo);
      data.logo = req.files.logo[0].filename;
    }

    if (req.files?.banner?.[0]?.filename) {
      if (business.banner) await Storage.deleteFile(business.banner);
      data.banner = req.files.banner[0].filename;
    }

    let gallery = req.files["gallery[]"]?.[0]?.filename ? req.files["gallery[]"] : [];
    if (gallery.length) {
      if (business.gallery && business.gallery.length > 0) {
        for (const file of business.gallery) {
          await Storage.deleteFile(file);
        }
      }
      data.gallery = gallery.map((file) => file.filename);
    }

    if (Array.isArray(data.business_tag)) {
      data.business_tag = await Promise.all(
        data.business_tag.map(async (tag) => ({
          id: tag || null,
          name: (await getAdsOption("tag", tag)) || "",
        }))
      );
    }

    if (data?.hour_type == "true") {
      data.hour_type = "selected";
      let hours = data.opening_hours;
      data.opening_hours = Object.keys(hours).map((day) => {
        const dayData = hours[day];
        return {
          day,
          open: dayData.open,
          close: dayData.close,
          enabled: dayData.enabled || false,
        };
      });
    } else {
      data.opening_hours = [];
      data.hour_type = "alwas";
    }
    data.slug = convertToSlug(data.business_name);
    const result = await business.updateOne(data);
    return res.successUpdate(result);
  } catch (error) {
    console.log(error)
    return res.someThingWentWrong(error);
  }
};

exports.edit = async (req, res) => {
  try {
    const { id, slug } = req.params;
    const where = { deletedAt: null, ...(id ? { _id: id } : { slug }) };
    const business = await BusinesseModel.findOne(where);
    if (!business) return res.noRecords();
    return res.success(business);
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.getBusinesses = async (req, res) => {
  try {
    const { id } = req.params;

    const where = {
      deletedAt: null,
      $or: [{ _id: id }, { slug: id }]
    }
    const business = await BusinesseModel.findOne(where)
      .populate({ path: "owner_id", select: "name mobile email" })
      .populate({ path: "country", select: "name" })
      .populate({ path: "state", select: "name" })
      .populate({ path: "city", select: "name" })
      .populate({ path: "category_id", select: "name" })
      .populate({ path: "business_label", select: "name" })
      .populate({ path: "time_in_business", select: "name" });
    if (!business) return res.noRecords();
    return res.success(business);
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.createBusinessPreview = async (req, res) => {
  try {
    const { step = 1, id } = req.params;

    let business;
    if (id) {
      business = await BusinessPreview.findById(id);
      if (!business) {
        return res
          .status(404)
          .json({ status: false, message: "Business not found." });
      }
    } else {
      if (parseInt(step) !== 1) {
        return res.status(400).json({
          status: false,
          message: "Invalid request: ID is required for steps other than 1.",
        });
      }
      const lastbusiness = await BusinessPreview.findOne()
        .sort({ uniqueId: -1 })
        .select("uniqueId");
      const lastUniqueId = lastbusiness ? lastbusiness.uniqueId : null;
      business = new BusinessPreview({
        uniqueId: generateBusinessId(lastUniqueId),
      });
    }
    business.step = step;
    switch (parseInt(step)) {
      case 1:
        const { category_id, mainCategory, SubCategory, ChildCategory, category, other } = req.body;
        if (other != 1) business.category_id = category_id;
        business.ChildCategory = ChildCategory || null;
        business.mainCategory = mainCategory || null;
        business.SubCategory = SubCategory || null;
        business.owner_id = req.admin_id;
        business.category = category;
        business.other = other;
        break;

      case 2:
        const { country_id, state_id, city_id } = req.body;
        business.country_id = country_id;
        business.state_id = state_id;
        business.city_id = city_id;
        break;

      case 3:
        const {
          business_name,
          story,
          year_ago,
          business_tag,
          business_label,
          specialities,
          time_in_business,
          hour_type,
          opening_hours,
        } = req.body;
        business.business_name = business_name;
        business.story = story;

        if (Array.isArray(business_tag)) {
          business.business_tag = await Promise.all(
            business_tag.map(async (tag) => ({
              id: tag || null,
              name: (await getAdsOption("tag", tag)) || "",
            }))
          );
        }
        business.business_label = business_label;
        business.time_in_business = time_in_business;
        business.year_ago = year_ago || 0;
        business.specialities = specialities;
        business.hour_type = hour_type;
        business.opening_hours = opening_hours;

        break;

      case 4:
        const { video } = req.body;
        if (req.files?.gallery?.[0]?.filename) {
          if (business.gallery && business.gallery.length > 0) {
            for (const file of business.gallery) {
              await Storage.deleteFile(file);
            }
          }
          // console.log("req.files", req.files)
          business.gallery = req.files.gallery.map((file) => file.filename);
        }

        if (req.files?.logo?.[0]?.filename) {
          if (business.logo) {
            await Storage.deleteFile(business.logo);
          }
          business.logo = req.files.logo[0].filename;
        }

        if (req.files?.banner?.[0]?.filename) {
          if (business.banner) {
            await Storage.deleteFile(business.banner);
          }
          business.banner = req.files.banner[0].filename;
        }

        if (req.files?.attachments?.[0]?.filename) {
          if (business.attachments) {
            await Storage.deleteFile(business.attachments);
          }
          business.attachments = req.files.attachments[0].filename;
        }

        business.video = video || "";
        break;

      case 5:
        const {
          name,
          email,
          website,
          phone,
          whatsapp,
          phone_code,
          social_profile,
          address,
          zip,
          lat,
          long,
        } = req.body;
        business.name = name || "";
        business.email = email || "";
        business.website = website || "";
        business.phone = phone || "";
        business.whatsapp = whatsapp || "";
        business.phone_code = phone_code || "";
        business.social_profile = social_profile;
        business.address = address || "";
        business.zip = zip || "";
        business.lat = lat || "";
        business.long = long || "";
        break;
      case 6:
        business.status = 1;
        break;
      default:
        return res.status(400).json({ message: "Invalid step value." });
    }

    await business.save();
    if (parseInt(step) === 6) {
      const finalBusiness = new BusinesseModel({
        ...business.toObject(),
        slug: convertToSlug(business.business_name),
      });
      await finalBusiness.save();
      return res.successInsert(finalBusiness);
    }
    return res.successInsert(business);
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.getBusinessPreview = async (req, res) => {
  try {
    const { id } = req.params;
    const { status = 0 } = req.query;
    const criteria = id ? { _id: new mongoose.Types.ObjectId(id) } : { owner_id: req.admin_id, status };

    const aggregate = getBusinessAggregate(criteria)
    const record = await BusinessPreview.aggregate(aggregate);

    if (record.length == 0) return res.noRecords();
    return res.success(record?.[0]);

  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.getFavouriteBusiness = async (req, res) => {
  try {
    const { limit = 10, pageNo = 1, query = '', orderBy, orderDirection = -1 } = req.query;
    const { userId } = req.params;
    const skip = (pageNo - 1) * limit;
    const sortOrder = orderDirection === '1' ? 1 : -1;

    const matchStage = { deletedAt: null };

    // Search functionality
    if (query) {
      matchStage.$or = [
        { business_name: { $regex: query, $options: 'i' } },
        { "business_tag.name": { $regex: query, $options: 'i' } }
      ];
    }

    // Admin check
    if (req.admin_id) {
      matchStage.likes = req.admin_id;
    }

    const params = { skip, limit, orderBy, sortOrder, userId }
    const aggregation = businessAggregationPipeline(matchStage, params);

    // Get total count
    const totalCount = await BusinesseModel.countDocuments(matchStage);

    // Execute aggregation
    const businesses = await BusinesseModel.aggregate(aggregation);

    return res.pagination(businesses, totalCount, limit, pageNo);

  } catch (error) {
    console.error('Error fetching favorite businesses:', error);
    return res.someThingWentWrong(error);
  }
};

function businessAggregationPipeline(matchStage, params) {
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
        localField: 'country_id',
        foreignField: 'id',
        as: 'countryDetails'
      }
    },
    { $unwind: { path: '$countryDetails', preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: 'states',
        localField: 'state_id',
        foreignField: 'id',
        as: 'stateDetails'
      }
    },
    { $unwind: { path: '$stateDetails', preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: 'cities',
        localField: 'city_id',
        foreignField: 'id',
        as: 'cityDetails'
      }
    },
    { $unwind: { path: '$cityDetails', preserveNullAndEmptyArrays: true } },
    {
      $lookup: {
        from: 'ad_labels',
        localField: 'business_label',
        foreignField: '_id',
        as: 'businessLabelDetails'
      }
    },
    { $unwind: { path: '$businessLabelDetails', preserveNullAndEmptyArrays: true } },
    {
      $addFields: {
        isLiked: { $in: [params?.userId, '$likes'] },
        logo: {
          $cond: {
            if: { $ne: ["$logo", "user/avatar.png"] },
            then: { $concat: [process.env.BASEURL, "/uploads/business/", "$logo"] },
            else: "$logo"
          }
        },
        banner: {
          $cond: {
            if: { $ne: ["$banner", "user/avatar.png"] },
            then: { $concat: [process.env.BASEURL, "/uploads/business/", "$banner"] },
            else: "$banner"
          }
        },
        gallery: {
          $map: {
            input: "$gallery",
            as: "img",
            in: {
              $cond: {
                if: { $ne: ["$$img", "user/avatar.png"] },
                then: { $concat: [process.env.BASEURL, "/uploads/business/", "$$img"] },
                else: "$$img"
              }
            }
          }
        },
        attachments: {
          $cond: {
            if: { $ne: ["$attachments", ""] },
            then: { $concat: [process.env.BASEURL, "/uploads/business/", "$attachments"] },
            else: ""
          }
        }
      }
    },
    { $sort: { [params.orderBy]: params.sortOrder } },
    { $skip: params.skip },
    { $limit: Number(params.limit) }
  ];
}


function getBusinessAggregate(criteria) {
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
      }
    },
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
      $addFields: {
        category: { $arrayElemAt: ["$category", 0] },
        countries: { $arrayElemAt: ["$countries", 0] },
        states: { $arrayElemAt: ["$states", 0] },
        cities: { $arrayElemAt: ["$cities", 0] },
        attachments: {
          $concat: [process.env.BASEURL, "/uploads/business/", "$attachments"]
        },
        gallery: {
          $map: {
            input: "$gallery",
            as: "img",
            in: { $concat: [process.env.BASEURL, "/uploads/business/", "$$img"] }
          }
        },
        banner: {
          $concat: [process.env.BASEURL, "/uploads/business/", "$banner"]
        },
        logo: {
          $concat: [process.env.BASEURL, "/uploads/business/", "$logo"]
        },
      }
    }
  ];
}