const { licenseCheck, errorHandler, customMethods } = require("../middelwares");
const generalSettingsController = require("../controllers/generalSettingsController");
const locationController = require("../controllers/locationController");
const PageSectionListController = require("../controllers/PageSectionListController");
const advertiseSettingController = require("../controllers/advertiseSettingController");

const express = require("express");
const router = express.Router();

router.use(function (req, res, next) {
  res.header(
    "Access-Control-Allow-Headers",
    "x-access-token, Origin, Content-Type, Accept"
  );
  next();
});

// License Check..
router.use(customMethods);
router.use(licenseCheck);

// Admin Routes

router.get("/settings/:type", generalSettingsController.getGeneralSetting);
//  ---------------  Locations Routes ---------------------//
router.get("/country", locationController.country_json_list);
router.get("/state", locationController.state_json_list);
router.get("/city", locationController.city_json_list);

router.post("/add-section", PageSectionListController.add_section);

router.use("/admin/", require("./admin/index.routes"));

// Application Error handler
router.use(errorHandler);

// 404 API not found
router.all("*", function (req, res) {
  res.status(404).send({ status: 404, message: "API not found", data: [] });
});

module.exports = router;
