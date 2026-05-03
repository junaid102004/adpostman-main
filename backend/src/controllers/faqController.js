const FaqModel = require("../models/Faq");
const mongoose = require('mongoose');

exports.create = async (req, res) => {
  try {
    const faq = await FaqModel.create(req.body);
    return res.successInsert(faq);
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};

exports.list_json = async (req, res) => {
  try {
    const {limit = 10,pageNo = 1,query = "", orderBy = "name", orderDirection = -1} = req.query;

    const skip = (pageNo - 1) * limit;
    const sortOrder = orderDirection === "1" ? 1 : -1;

    const searchFilter = {};
    searchFilter["$and"] = [{ deletedAt: null }];

    if (query) {
      searchFilter["$or"] = [];
      searchFilter["$or"].push(
        { answer: { $regex: query, $options: "i" } },
        { question: { $regex: query, $options: "i" } }
      );
    }
    const totalCount = await FaqModel.countDocuments(searchFilter);

    const faq = await FaqModel.find(searchFilter)
      .populate({path: "faq_category_id", select: "name"})
      .skip(skip)
      .limit(Number(limit))
      .sort({ [orderBy]: sortOrder });

    return res.pagination(faq, totalCount, limit, pageNo);
  } catch (error) {
    return res.datatableNoRecords();
  }
};

exports.list = async (req, res) => {
  try {
    const { categoryid } = req?.params;
    const { limit, orderBy = "question", pageNo, orderDirection = -1 } = req.query;

    const skip = (pageNo - 1) * limit;
    const matchStage = { deletedAt: null };
    if (categoryid) matchStage.faq_category_id = new mongoose.Types.ObjectId(categoryid);

    const sortOrder = orderDirection === "1" ? 1 : -1;

    const pipeline = [
      { $match: matchStage },
      { $sort: { [orderBy]: sortOrder } },
      { $skip: parseInt(skip) },
      ...(limit ? [{ $limit: parseInt(limit) }] : []),
    ];
 
    const faq = await FaqModel.aggregate(pipeline);
    
    if (faq.length === 0) return res.noRecords();

    return res.success(faq);

  } catch (error) {
    console.log(error)
    return res.someThingWentWrong(error);
  }
};


exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const faq = await FaqModel.findById(id);
    if (!faq) return res.noRecords();
    const result = await faq.updateOne(req.body);
    return res.successUpdate(result);
  } catch (error) {
    return res.someThingWentWrong(error);
  }
};
