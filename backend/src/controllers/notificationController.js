
const NotificationModel = require('../models/Notification');
const mongoose = require('mongoose');
const baseUrl = process.env.BASEURL

exports.create = async (req, res) => {
    try {
        const data = req.body;
        data.senderId = req.admin_id;
        const notification = await NotificationModel.create(data);
        return res.successInsert(notification);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
};

exports.list_json = async (req, res) => {
    try {
        const { limit = 10, pageNo = 1, query = '', orderBy, orderDirection = -1 } = req.query;
        const skip = (pageNo - 1) * limit;
        const sortOrder = orderDirection === '1' ? 1 : -1;

        const searchFilter = {};
        searchFilter["$and"] = [{ deletedAt: null }];

        if (query) {
            searchFilter["$or"] = [];
            searchFilter["$or"].push({ message: { $regex: query, $options: 'i' } });
        }

        const totalCount = await NotificationModel.countDocuments(searchFilter);

        const result = await NotificationModel.find(searchFilter)
            .skip(skip)
            .limit(Number(limit))
            .sort({ [orderBy]: sortOrder });

        return res.pagination(result, totalCount, limit, pageNo);
    } catch (error) {
        return res.datatableNoRecords();
    }
}

exports.getureadnotification = async (req, res) => {
    try {
        const userId  = req.query.userId;

        const notifications  = await NotificationModel.find({ receiverId: req.admin_id, isRead: false }).sort({ ['createdAt']: 1 });
        if (notifications.length === 0) return res.noRecords();

        if (userId) {
            await NotificationModel.updateMany(
                { receiverId: req.admin_id, isRead: false },
                { $set: { isRead: true } }
            );
        }
        return res.success(notifications);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}


exports.getuAllnotification = async (req, res) => {
    try {
        const result = await NotificationModel.find({ receiverId: req.admin_id }).sort({ ['createdAt']: 1 });
        if (result.length === 0) return res.noRecords();
        return res.success(result);
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

