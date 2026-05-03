const { ContactUs } = require("../models");
const { sendEmail } = require("../helpers/sendMail");
const CommentModel = require("../models/Comment");
const AdvertisementModel = require("../models/Advertisement");
const BusinessModel = require("../models/Business");
const BlogModel = require("../models/Blog");
const ViewLog = require("../models/ViewLog");
const mongoose = require("mongoose");

exports.addContactUs = async (req, res) => {
  try {
    // Destructure the fields from the request body
    const { name, email, mobile, country_code, subject, message } = req.body;

    // Validate the required fields
    if (!name || !email || !mobile || !country_code || !subject || !message) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Create a new instance of the ContactUs model
    const newContact = new ContactUs({
      name,
      email,
      mobile,
      country_code,
      subject,
      message,
      // type will default to 1 if not provided in the request body
    });

    // Save the document to the database
    const savedContact = await newContact.save();

    // Return a success response with the saved contact
    return res.status(201).json({
      message: "Contact Us form submitted successfully",
      data: savedContact,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong, please try again later",
      error: error.message,
    });
  }
};

exports.contactUsList = async (req, res) => {
  try {
    var { limit, pageNo, query, orderBy, orderDirection } = req.query;

    limit = limit ? parseInt(limit) : 10;
    pageNo = pageNo ? parseInt(pageNo) : 1;
    query = query || null;
    orderBy = orderBy || "createdAt";
    orderDirection = orderDirection ? parseInt(orderDirection) : -1;

    var search = { deletedAt: null };
    if (query) {
      search.$or = [
        { name: new RegExp(query, "i") },
        // { last_name: new RegExp(query, 'i') },
        { mobile: new RegExp(query, "i") },
        { email: new RegExp(query, "i") },
        { message: new RegExp(query, "i") },
      ];
    }

    var results = await ContactUs.find(search)
      .select("type name mobile email message createdAt")
      .limit(limit)
      .skip((pageNo - 1) * limit)
      .sort({ [orderBy]: orderDirection });

    const total_count = await ContactUs.countDocuments(search);
    if (results.length > 0) {
      return res.pagination(results, total_count, limit, pageNo);
    } else {
      return res.datatableNoRecords();
    }
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.commentBlog = async (req, res) => {
  try {
    const data = req.body;
    data.userId = req.admin_id;
    const createComment = await CommentModel.create(data);

    const commentWithUser = await getComments({ _id: createComment._id });

    return res.status(201).json({
      message: "Comment submitted successfully",
      data: commentWithUser[0],
    });
  } catch (error) {
    return res.status(500).json({
      message: "Something went wrong, please try again later",
      error: error.message,
    });
  }
};

exports.commentList = async (req, res) => {
  try {
    // await sendEmail("ajaysharan2@gmail.com", "Test Email", "This is a test email.");
    const { blogId } = req.params;
    const {
      limit = 10,
      pageNo = 1,
      orderBy = "createdAt",
      orderDirection = -1,
    } = req.query;
    const skip = (pageNo - 1) * limit;
    const sortOrder = orderDirection === "1" ? 1 : -1;
    let params = { skip, limit, order: orderBy, dir: sortOrder };
    let criteria = {
      deletedAt: null,
      blogId: new mongoose.Types.ObjectId(blogId),
    };

    const { data: comments, totalCount } = await getNestedComments(
      criteria,
      params
    );

    return res.pagination(comments, totalCount, limit, pageNo);
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.socialAction = async (req, res) => {
  try {
    const { advId } = req.params;
    const userId = req.admin_id; 
    const advertisement = await AdvertisementModel.findById(advId);

    if (!advertisement) {
      return res.status(404).json({
        status: false,
        message: "Advertisement not found",
      });
    }

    const hasLiked = advertisement.likes.includes(userId);

    if (hasLiked) {
      await advertisement.removeLike(userId);
      return res.status(200).json({
          status: true,
          message: "Remove To Favorite  successfully",
          data: 0,
      });
    } else {
      await advertisement.addLike(userId);
      return res.status(201).json({
          status: true,
          message: "Add To Favoritesuccessfully",
          data: 1,
      });
    }
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: "Something went wrong",
    });
  }
};

exports.businessSocialAction = async (req, res) => {
  try {
    const { advId } = req.params;
    const userId = req.admin_id; // Fetch user ID from request

    // Fetch advertisement by ID
    const business = await BusinessModel.findById(advId);
    //    console.log(business);
    if (!business) {
      return res.status(404).json({
        status: false,
        message: "Business not found",
      });
    }
    const hasLiked = business.likes.includes(userId);
    if (hasLiked) {
      await business.removeLike(userId);
      return res.status(200).json({
        status: true,
        message: "Unlike successfully",
        data: 0,
      });
    } else {
      await business.addLike(userId);
      return res.status(201).json({
        status: true,
        message: "Like successfully",
        data: 1,
      });
    }
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: "Something went wrong",
    });
  }
};

exports.addView = async (req, res) => {
  try {
    const { userId }  = req.query;
    const { type, ipAddress, referenceId } = req.body;
    // Check if this user/IP has already viewed it
    const query = {  reference_id: referenceId,type };

    if (userId) {
      query.$or = [{ user_id: userId }, { ip_address: ipAddress }];
    } else {
      query.ip_address = ipAddress;
    }
    const existingView = await ViewLog.findOne(query);

    if (!existingView) {
      await ViewLog.create({
        reference_id: referenceId,
        type,
        user_id: userId,
        ip_address: ipAddress,
      });

      let Model;
      if (type === "advertisement") Model = AdvertisementModel;
      else if (type === "blog") Model = BlogModel;
      else if (type === "business") Model = BusinessModel;

      if (Model)  await Model.updateOne({ _id: referenceId }, { $inc: { views: 1 } });
    }
    return res.success([]);
  } catch (error) {
    return res.someThingWentWrong();
  }
};

async function getNestedComments(criteria, params) {
  try {
    const commentsTree = await CommentModel.aggregate([
      {
        $match: {
          ...criteria,
          parentCommentId: { $exists: false, $eq: null },
        },
      },
      {
        $lookup: {
          from: "users",
          let: { userId: "$userId" },
          pipeline: [
            { $match: { $expr: { $eq: ["$_id", "$$userId"] } } },
            {
              $project: {
                _id: 0,
                name: 1,
                profile: {
                  $cond: {
                    if: {
                      $or: [
                        { $eq: ["$profile", null] },
                        { $eq: ["$profile", ""] },
                      ],
                    },
                    then: {
                      $concat: [process.env.BASEURL, "/uploads/default.jpeg"],
                    },
                    else: {
                      $concat: [
                        process.env.BASEURL,
                        "/uploads/customer/",
                        "$profile",
                      ],
                    },
                  },
                },
                email: 1,
                mobile: 1,
              },
            },
          ],
          as: "userData",
        },
      },
      {
        $unwind: {
          path: "$userData",
          preserveNullAndEmptyArrays: true, // Keep comments even if user data is missing
        },
      },
      {
        $graphLookup: {
          from: "comments",
          startWith: "$_id",
          connectFromField: "_id",
          connectToField: "parentCommentId",
          as: "children",
        },
      },
      {
        $sort: { [params.order]: params.dir },
      },
      {
        $facet: {
          data: [{ $skip: params.skip }, { $limit: Number(params.limit) }],
          totalCount: [{ $count: "count" }],
        },
      },
    ]);

    const data = commentsTree[0]?.data || [];
    const totalCount = commentsTree[0]?.totalCount[0]?.count || 0;
    return { data, totalCount };
  } catch (error) {
    console.error("Error fetching nested comments:", error);
    throw error;
  }
}

async function getComments(criteria) {
  try {
    const data = CommentModel.aggregate([
      {
        $match: criteria,
      },
      {
        $lookup: {
          from: "users",
          let: { userId: "$userId" },
          pipeline: [
            { $match: { $expr: { $eq: ["$_id", "$$userId"] } } },
            {
              $project: {
                _id: 0,
                name: 1,
                profile: {
                  $cond: {
                    if: {
                      $or: [
                        { $eq: ["$profile", null] },
                        { $eq: ["$profile", ""] },
                      ],
                    },
                    then: {
                      $concat: [process.env.BASEURL, "/uploads/default.jpeg"],
                    },
                    else: {
                      $concat: [
                        process.env.BASEURL,
                        "/uploads/customer/",
                        "$profile",
                      ],
                    },
                  },
                },
                email: 1,
                mobile: 1,
              },
            },
          ],
          as: "userData",
        },
      },
      {
        $unwind: {
          path: "$userData",
          preserveNullAndEmptyArrays: true, // Keep comments even if user data is missing
        },
      },
    ]);
    return data;
  } catch (error) {
    console.error("Error fetching nested comments:", error);
    throw error;
  }
}
