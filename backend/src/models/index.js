const Admin = require("./Admin");
const GeneralSetting = require("./GeneralSetting");
const CmsPage = require("./CmsPage");
const ContactUs = require("./ContactUs")
const Retreat = require("./Retreat")
const User = require("./User")
const PageList = require("./PageList")
const SectionList = require("./SectionList")
const Otp = require("./Otp")
const Plan = require("./Plan")
const PlanPurchase = require("./PlanPurchase")
const mongoose = require('mongoose');

const connection = mongoose.connection;
const db = mongoose.connection.db;
const createFromHexString = mongoose.Types.ObjectId.createFromHexString;


module.exports = {Plan, PlanPurchase, User, Admin, GeneralSetting, CmsPage, ContactUs, Retreat, mongoose, connection, createFromHexString, PageList, SectionList, db };
