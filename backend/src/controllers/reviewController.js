
const ReviewModel = require('../models/Review');
const mongoose = require('mongoose');
const baseUrl = process.env.BASEURL

exports.create = async (req, res) => {
    try {
        const data = req.body;
        data.user_id = req.admin_id;
        const existingReview = await ReviewModel.findOne({
            user_id      : data.user_id,
            reference_id : new mongoose.Types.ObjectId(data.reference_id)
        });
     
        if (existingReview)  return res.noRecords(false,'You have already reviewed this');

        const review = await ReviewModel.create(data);
        const result =  await getReviewAggregate({_id: review._id})
        return res.successInsert(result[0].record[0]);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
};

async function getReviewAggregate(criteria, params=null) {
    try {
        const data =  ReviewModel.aggregate([
            { $match: criteria },
            { 
                $lookup: {
                    from: "users", // Ensure this matches your actual users collection name
                    let: { userId: "$user_id" },
                    pipeline: [
                        { 
                            $match: { $expr: { $eq: ["$_id", "$$userId"] } } 
                        },
                        { 
                            $project: { 
                                _id: 0,
                                name: 1,
                                profile: { 
                                    $cond: {
                                        if: { $or: [ { $eq: ["$profile", null] }, { $eq: ["$profile", ""] } ] },
                                        then: { $concat: [ baseUrl, "/uploads/default.jpeg" ] },
                                        else: { $concat: [ baseUrl, "/uploads/customer/", "$profile" ] }
                                    }
                                }
                            } 
                        }
                    ],
                    as: "userData"
                }
            },
            { $unwind: "$userData" },
            { 
                $project: {
                    rating: 1,
                    title: 1,
                    comment: 1,
                    createdAt: 1,
                    userData: 1
                }
            },
            {
                $facet: {
                  total: [{ $group: { _id: null, count: { $sum: 1 } } }],
                  avgRating: [ { $group: { _id: null, avg: { $avg: "$rating" } } } ],
                  record: [
                    ...(params?.order && params?.dir ? [
                        { $sort: { [params.order]: params.dir } }
                    ] : []),

                    ...(params?.skip ? [
                        { $skip: params.skip },
                        { $limit: params.limit }
                    ] : []),
                  ],
                  
                },
            },
        ]);
        return data
    } catch (error) {
        console.error("Error fetching nested comments:", error);
        throw error;
    }
}

exports.reviewList = async (req, res) => {
    try {
        const { reference_type, reference_id, limit = 10, pageNo = 1, orderBy = 'createdAt', orderDirection = -1 } = req.query;

        const allowedTypes = ["Advertisement", "Business", "User"];
        if (!allowedTypes.includes(reference_type)) {
            return res.status(400).json({
                status: false,
                message: "Invalid reference_type. Allowed values: Advertisement, Business, User"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(reference_id)) {
            return res.status(400).json({
                status: false,
                message: "Invalid reference_id format"
            });
        }

        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;
        let params = { skip, limit, order: orderBy, dir: sortOrder };
        
        const criteria = { reference_type,  reference_id: new mongoose.Types.ObjectId(reference_id) };
       
        const result =  await getReviewAggregate(criteria, params)
       
        const data = result[0];
        const totalCount =  (data.total && data.total.length > 0) ? data.total[0].count: 0;
        const avgRating = (data.avgRating && data.avgRating.length > 0) ? data.avgRating[0].avg:0;
        
        return res.pagination(data.record, totalCount, limit, pageNo, { avgRating });
    } catch (error) { 
        return res.someThingWentWrong(error);
    }
};

 
exports.list_json = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy = 'name', orderDirection = -1 } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        const searchFilter = {};
        searchFilter["$and"] = [{ deletedAt: null }];

        if (query) {
            searchFilter["$or"] = [];
            searchFilter["$or"].push({ name: { $regex: query, $options: 'i' } });
        }

        const totalCount = await RoleModel.countDocuments(searchFilter);

        // Fetch banners with pagination, sorting, and filtering
        const roles = await RoleModel.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(roles, totalCount, limit, pageNo);
    } catch (error) {
        return res.datatableNoRecords();
    }
}

exports.list = async (req, res) => {
    try {
        const roles = await RoleModel.find({ deletedAt: null }).sort({ ['name']: 1 });
        if (roles.length === 0) return res.noRecords();
        return res.success(roles);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}


