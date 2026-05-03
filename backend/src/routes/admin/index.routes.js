const authController = require('../../controllers/authController')
const generalSettingsController = require('../../controllers/generalSettingsController')
const retreatController = require('../../controllers/retreatController');
const bannerController = require('../../controllers/bannerController');
const CommonController = require('../../controllers/CommonController');
const roleController = require('../../controllers/roleController');
const userController = require('../../controllers/userController');
const adminController = require('../../controllers/adminController');
const locationController = require('../../controllers/locationController');
const categoryController = require('../../controllers/categoryController');
const cmsPageController = require('../../controllers/cmsPageController');
const designationController = require('../../controllers/designationController');
const faqCategoryController = require('../../controllers/faqCategoryController');
const newsletterController = require('../../controllers/newsletterController');
const faqRequestController = require('../../controllers/faqRequestController');
const faqController = require('../../controllers/faqController');
const businessController = require('../../controllers/businessController');
const advertisementController = require('../../controllers/advertisementController');
const PageSectionListController = require('../../controllers/PageSectionListController');
const sponsorController = require('../../controllers/sponsorController');
const ourTeamController = require('../../controllers/ourTeamController');
const testimonialController = require('../../controllers/testimonialController');
const blogAuthorController = require('../../controllers/blogAuthorController');
const blogController = require('../../controllers/blogController');
const lableController = require('../../controllers/lableController');
const advertiseSettingController = require('../../controllers/advertiseSettingController');
const chatController = require('../../controllers/chatController');
const planController = require('../../controllers/planController');
const addOnPlanController = require('../../controllers/addOnPlanController');
const promotionPlanController = require('../../controllers/promotionPlanController');

const Constants = require('../../helpers/constant');
// const PolicyController = require("../../controllers/policyController");

const { showValidationErrors, authCheckAdmin } = require('../../middelwares');
const checkValid = require('../../middelwares/validator');
const router = require('express').Router()
const Storage = require('../../helpers/storage.js');
const upload = new Storage.uploadTo({ dir: 'profile', isImage: true });
const uploadSettings = new Storage.uploadTo({ dir: 'settings', isImage: true });
const retreatSettings = new Storage.uploadTo({ dir: 'retreat' });
const bannerSettings = new Storage.uploadTo({ dir: 'banner' });
const adminSettings = new Storage.uploadTo({ dir: 'profile' });
const userSettings = new Storage.uploadTo({ dir: 'customer' });
const cateogyrSettings = new Storage.uploadTo({ dir: 'category' });
const cmsSettings = new Storage.uploadTo({dir: 'cms_pages'});
const businessSettings = new Storage.uploadTo({ dir: 'business' });
const AdvertisementSettings = new Storage.uploadTo({ dir: 'advertisement' });
const SponsorSettings = new Storage.uploadTo({ dir: 'sponsor' });
const ourteamSettings = new Storage.uploadTo({ dir: 'ourteam' });
const testimonialSettings = new Storage.uploadTo({ dir: 'testimonial' });
const blogAuthorSettings = new Storage.uploadTo({ dir: 'blogauthor' });
const blogSettings = new Storage.uploadTo({ dir: 'blogs' });
const countrySettings = new Storage.uploadTo({ dir: 'country' });
const stateSettings = new Storage.uploadTo({ dir: 'state' });
const citySettings = new Storage.uploadTo({ dir: 'city' });

// User Auth
router.post('/login', checkValid('login'), showValidationErrors, authController.login);
router.post('/send-otp', checkValid('sendOtp'), showValidationErrors, authController.sendotp);
router.post('/reset-password', checkValid('resetPassword'), showValidationErrors, authController.resetPassword);

router.get('/constant-list/', (req, res) => {
    res.json(Constants); // Send the constants as a JSON response
});
router.get("/adsOption", advertiseSettingController.getAllOption);



// Customer Protected Routes
router.put('/updateCountry/:id', countrySettings.fields([{ name: 'image', maxCount: 1, isImage: true },{ name: 'flag', maxCount: 1, isImage: true },{ name: 'banner', maxCount: 1, isImage: true }]), locationController.updateCountry);
router.put('/updateState/:id', stateSettings.fields([{ name: 'image', maxCount: 1, isImage: true }, ,{ name: 'banner', maxCount: 1, isImage: true }]), locationController.updateState);
router.put('/updateCity/:id', citySettings.fields([{ name: 'image', maxCount: 1, isImage: true }, ,{ name: 'banner', maxCount: 1, isImage: true }]), locationController.updateCity);

router.get('/country', locationController.country_json_list);
router.get('/country-list', locationController.country_list);
router.get('/state-list/:country_id?', locationController.state_list);
router.get('/state', locationController.state_json_list);
router.get('/city', locationController.city_json_list);
router.get('/city-list/:state_id?', locationController.city_list);

router.get('/banner-datatable/', bannerController.list);

router.get('/settings-list/:type', generalSettingsController.listGeneralSetting);
router.get('/settings/:type', generalSettingsController.getGeneralSetting);

// Protected Routes..
router.use(authCheckAdmin);
router.get('/logout', authController.logout);
router.post('/change-password', checkValid('changePassword'), showValidationErrors, authController.changePassword);
router.get('/profile', authController.getProfile);
router.post('/update-profile', upload.single('image'), checkValid('updateProfile'), showValidationErrors, authController.updateProfile);
router.post('/change-profile-image', upload.single('image'), authController.changeProfileImage);



router.delete('/toggle-status/:table/:id', generalSettingsController.toggleStatus);
router.delete('/delete-record/:table/:id', generalSettingsController.commonDelete);
router.put('/update-settings', uploadSettings.fields([{ name: 'favicon', maxCount: 1 }, { name: 'logo', maxCount: 1 }, { name: 'footer_logo', maxCount: 1 }]), generalSettingsController.updateGeneralSetting)

router.post('/retreat', retreatSettings.fields([{ name: 'image', maxCount: 1, isImage: true }, { name: 'itinerary', maxCount: 1, isDoc: true }]), checkValid('retreat'), showValidationErrors, retreatController.create)
router.put('/retreat', retreatSettings.fields([{ name: 'image', maxCount: 1, isImage: true }, { name: 'itinerary', maxCount: 1, isDoc: true }]), checkValid('retreat'), showValidationErrors, retreatController.update)

// ---------- Page and Section List Routes-----------------//
router.get('/page-list', PageSectionListController.page_list);
router.get('/page-detail/:slug', PageSectionListController.pagedetail);
router.get('/section-list/:page_id', PageSectionListController.section_list);
// policy route 

// ----------- Banner Routes -------------------------//
router.post('/banner', bannerSettings.fields([{ name: 'image', maxCount: 1, isImage: true }]), checkValid('banner'), showValidationErrors, bannerController.create)
router.put('/banner', bannerSettings.fields([{ name: 'image', maxCount: 1, isImage: true }]), checkValid('banner'), showValidationErrors, bannerController.update)
router.get('/banner-edit/:slug', bannerController.detail);

// ------------------ Subadmin routes -------------------//
router.get('/subadmin', adminController.list_json);
router.get('/subadmin/:id', adminController.getUser);
router.post('/subadmin/add', adminSettings.fields([{ name: 'image', maxCount: 1, isImage: true }]), checkValid('addSubadmin'), showValidationErrors, adminController.create);
router.put('/subadmin/edit/:id', adminSettings.fields([{ name: 'image', maxCount: 1, isImage: true }]), checkValid('updateSubadmin'),showValidationErrors,adminController.update);
router.get('/subadmin_permission/:id', adminController.subadminPermission);
router.post('/update_subadmin_permission/:id', adminController.updateSubadminPermission);

// ------------------- Role routes ---------------------------///////
router.get('/role-datatable', roleController.list_json);
router.get('/role', roleController.list);
router.get('/role/:id', roleController.getRoleById);
router.post('/role/add',  checkValid('Role'), roleController.create);
router.put('/role/edit/:id', checkValid('Role'), roleController.updateRole);

router.get('/role_permission/:id', roleController.role_permission);
router.post('/update_role_permission/:id', roleController.updateRolePermission);


// ------------------- Chat routes ---------------------------///////
router.get('/messages/:sender/:receiver', chatController.getChatHistory);


// ----------- Plan Model -------------------------//
router.get('/plan-datatable', planController.listPlans);
router.post('/plan', checkValid('Plan'), showValidationErrors, planController.createPlan);
router.put('/plan/edit/:id', checkValid('Plan'), showValidationErrors,planController.updatePlan);

// ----------- Add on Plan Model -------------------------//
router.get('/addon-plan-datatable', addOnPlanController.listAddOnPlans);
router.post('/addon-plan', checkValid('AddOnPlan'),showValidationErrors, addOnPlanController.createAddOnPlans);
router.put('/addon-plan/edit/:id', checkValid('AddOnPlan'), showValidationErrors, addOnPlanController.updateAddOnPlan);

// ----------- Add on Plan Model -------------------------//
router.get('/promotion-plan-datatable', promotionPlanController.listPromotionPlans);
router.post('/promotion-plan', promotionPlanController.createPromotionPlans);
router.put('/promotion-plan/edit/:id', promotionPlanController.updatePromotionPlan);


//--------------------- plans Log ---------------------------// 
router.get('/log-userplan-purchases', planController.listUserPlanPurchases);
router.get('/mambershipPlanDetails/:id', planController.mambershipPlanDetails);
router.get('/mambershipPlanLogs/:plan_id', planController.mambershipPlanLogs);


//--------------------- Add-On plans Log ---------------------------// 
router.get('/log-user-addonplan-purchases', addOnPlanController.listUserAddOnPlanPurchases);
router.get('/addonPlanDetails/:id', addOnPlanController.addonPlanDetails);

//--------------------- Promotion plans Log ---------------------------// 
router.get('/log-user-promotion-purchases', promotionPlanController.logsUserPromotionPlanPurchases);
router.get('/promotionPlanDetails/:id', promotionPlanController.promotionPlanDetails);

// ------------------- User routes ---------------------------///////
router.get('/user', userController.list_json);
router.get('/user-list', userController.list);
router.get('/user-list-unreadmessge', userController.list_WithUnreadmessge);
router.get('/user/:id', userController.getUser);
router.get('/user/slug/:slug', userController.getUser);
router.post('/user/add', userSettings.fields([{ name: 'profile', maxCount: 1, isImage: true }]), checkValid('User'), showValidationErrors, userController.create);
router.put('/user/edit/:id', userSettings.fields([{ name: 'profile', maxCount: 1, isImage: true }]), checkValid('updateUser'),showValidationErrors,userController.update);

// ------------------- Cateogyr routes ---------------------------///////
router.post('/category', cateogyrSettings.fields([{ name: 'image', maxCount: 1, isImage: true },{ name: 'banner', maxCount: 1, isImage: true }]), checkValid('Category'), showValidationErrors, categoryController.create);
router.get('/category-datatable', categoryController.list_json);
router.get('/catgoryTree', categoryController.catgoryTree);
router.get('/category', categoryController.list);
router.get('/category/:id', categoryController.detail);
router.get('/category/slug/:slug', categoryController.edit);
router.put('/category/:id', cateogyrSettings.fields([{ name: 'image', maxCount: 1, isImage: true },{ name: 'banner', maxCount: 1, isImage: true }]), checkValid('updateCategory'),showValidationErrors,categoryController.update);

// ----------- CMS PAGES -------------------------------
// CRUD routes
router.post('/cms_page', cmsSettings.fields([{ name: 'image', maxCount: 1, isImage: true },{ name: 'video', maxCount: 1 }]), checkValid('CmsPage'), showValidationErrors, cmsPageController.create);
router.get('/cms_page', cmsPageController.list);
router.get('/cms_page/:id', cmsPageController.getPage);
router.get('/cms_page/slug/:slug', cmsPageController.getPage);
router.put('/cms_page/:id',  cmsSettings.fields([{ name: 'image', maxCount: 1, isImage: true },{ name: 'video', maxCount: 1 }]), checkValid('CmsPage'), showValidationErrors, cmsPageController.update);

// ------------------- Designation routes ---------------------------///////
router.get('/designation-datatable', designationController.list_json);
router.get('/designation', designationController.list);
router.get('/designation/:id', designationController.getDesignation);
router.get('/designation/slug/:id', designationController.getDesignation);
router.post('/designation/add',  checkValid('Designation'), designationController.create);
router.put('/designation/edit/:id', checkValid('Designation'), designationController.update);


// ------------------- Faq Category routes ---------------------------///////
router.get('/faqCategory-datatable', faqCategoryController.list_json);
router.get('/faqCategory', faqCategoryController.list);
router.get('/faqCategory/:id', faqCategoryController.getFaqCategory);
router.post('/faqCategory/add',  checkValid('FaqCategory'), faqCategoryController.create);
router.put('/faqCategory/edit/:id', checkValid('FaqCategory'), faqCategoryController.update);

// ----------- Newsletter -------------------------//
// router.post('/newsletter', checkValid('Newsletter'), showValidationErrors, newsletterController.create)
router.get('/newsletter-datatable', newsletterController.list_json);
router.get('/newsletter', newsletterController.list);

// ----------- Faq Request -------------------------//
router.get('/faqrequest-datatable', faqRequestController.list_json);
router.get('/faqrequest', faqRequestController.list);

// ----------- Faq Model -------------------------//
router.post('/faq/add',  checkValid('Faq'), faqController.create);
router.get('/faq-datatable', faqController.list_json);
router.get('/faq', faqController.list);
router.put('/faq/edit/:id', checkValid('Faq'), faqController.update);

// ------------------- Business routes ---------------------------///////

router.post('/business/add', businessSettings.fields([{ name: 'gallery[]', maxCount: 5, isImage: true },{ name: 'logo', maxCount: 1, isImage: true },{ name: 'banner', maxCount: 1, isImage: true }]), checkValid('Business'), showValidationErrors, businessController.create);
router.get('/business-datatable', businessController.list_json);
router.get('/business', businessController.list);
router.get('/businessDroplist', businessController.businessDroplist);
router.get('/business/:id', businessController.getBusinesses);
router.get('/business/slug/:slug', businessController.edit);
router.put('/business/edit/:id',  businessSettings.fields([{ name: 'gallery[]', maxCount: 5, isImage: true },{ name: 'logo', maxCount: 1, isImage: true },{ name: 'banner', maxCount: 1, isImage: true }]), checkValid('Business'), showValidationErrors, businessController.update);

// ------------------- Advertisements routes ---------------------------///////

router.put('/advertisement/add', AdvertisementSettings.fields([{ name: 'image[]', maxCount: 5, isImage: true },  { name: 'attachments', maxCount: 1 }]),  checkValid('Advertisement'), showValidationErrors, advertisementController.create);
router.get('/advertisement-datatable', advertisementController.list_json);
router.get('/advertisement', advertisementController.list);
router.get('/advertisement/:id', advertisementController.edit);
router.get('/advertisement/slug/:slug', advertisementController.getAdvertisement);
router.put('/advertisement/edit/:id',  AdvertisementSettings.fields([{ name: 'image[]', maxCount: 5, isImage: true }, { name: 'attachments', maxCount: 1 }]), checkValid('Advertisement'), showValidationErrors, advertisementController.update);

router.get('/getlabel', advertisementController.getlabel);

// ------------------- Sponser routes ---------------------------///////
router.get('/sponsor-datatable', sponsorController.list_json);
router.get('/sponsor', sponsorController.list);
router.get('/sponsor/:id', sponsorController.getSponsor);
router.post('/sponsor/add', SponsorSettings.fields([{ name: 'image', maxCount: 1, isImage: true }]), checkValid('Sponsor'),  sponsorController.create);
router.put('/sponsor/edit/:id',SponsorSettings.fields([{ name: 'image', maxCount: 1, isImage: true }]), checkValid('Sponsor'),  sponsorController.update);

// ------------------- Out Team  routes ---------------------------///////
router.get('/ourteam-datatable', ourTeamController.list_json);
router.get('/ourteam', ourTeamController.list);
router.get('/ourteam/:id', ourTeamController.getOurteam);
router.post('/ourteam/add', ourteamSettings.fields([{ name: 'image', maxCount: 1, isImage: true }]), checkValid('Ourteam'),  ourTeamController.create);
router.put('/ourteam/edit/:id',ourteamSettings.fields([{ name: 'image', maxCount: 1, isImage: true }]), checkValid('Ourteam'),  ourTeamController.update);

// ------------------- Testimonial Team  routes ---------------------------///////
router.get('/testimonial-datatable', testimonialController.list_json);
router.get('/testimonial', testimonialController.list);
router.get('/testimonial/:id', testimonialController.getTestimonial);
router.post('/testimonial/add', testimonialSettings.fields([{ name: 'image', maxCount: 1, isImage: true }]), checkValid('Testimonial'),  testimonialController.create);
router.put('/testimonial/edit/:id',testimonialSettings.fields([{ name: 'image', maxCount: 1, isImage: true }]), checkValid('Testimonial'),  testimonialController.update);

// ------------------- Blog Auther  routes ---------------------------///////
router.get('/blog-datatable', blogController.list_json);
router.get('/blog', blogController.list);
router.get('/blog/:id', blogController.editblog);
// router.get('/blog/slug/:slug', blogController.getBlog);
router.post('/blog/add', blogSettings.fields([{ name: 'image', maxCount: 1, isImage: true }]), checkValid('Blog'),  blogController.create);
router.put('/blog/edit/:id',blogSettings.fields([{ name: 'image', maxCount: 1, isImage: true }]), checkValid('Blog'),  blogController.update);

// ------------------- Blog  routes ---------------------------///////
router.get('/blogauthor-datatable', blogAuthorController.list_json);
router.get('/blogauthor', blogAuthorController.list);
router.get('/blogauthor/:id', blogAuthorController.getBlogauthor);
router.get('/blogauthor/edit/:id', blogAuthorController.edit);
router.post('/blogauthor/add', blogAuthorSettings.fields([{ name: 'image', maxCount: 1, isImage: true }]), checkValid('BlogAuthor'),  blogAuthorController.create);
router.put('/blogauthor/edit/:id',blogAuthorSettings.fields([{ name: 'image', maxCount: 1, isImage: true }]), checkValid('BlogAuthor'),  blogAuthorController.update);

// ----------- adlabel Model -------------------------//
router.post('/adlabelcreate',  checkValid('adsettings'), advertiseSettingController.Adlabelcreate);
router.get('/adlabel-datatable', advertiseSettingController.Adlabellist_json);
router.put('/adlabeledit/:id', checkValid('adsettings'), advertiseSettingController.Adlabelupdate);

// ----------- adlabel Model -------------------------//
router.post('/currencycreate',  checkValid('adsettings'), advertiseSettingController.Currencycreate);
router.get('/currency-datatable', advertiseSettingController.Currencylist_json);
router.put('/currencyedit/:id', checkValid('adsettings'), advertiseSettingController.Currencyupdate);

// ----------- PriceUnit Model -------------------------//
router.post('/priceunitcreate',  checkValid('adsettings'), advertiseSettingController.PriceUnitcreate);
router.get('/priceunit-datatable', advertiseSettingController.PriceUnitlist_json);
router.put('/priceunitedit/:id', checkValid('adsettings'), advertiseSettingController.PriceUnitupdate);

// ----------- PriceUnit Model -------------------------//
router.post('/tagcreate',  checkValid('adsettings'), advertiseSettingController.Tagcreate);
router.get('/tag-datatable', advertiseSettingController.Taglist_json);
router.put('/tagedit/:id', checkValid('adsettings'), advertiseSettingController.Tagupdate);

// ----------- PriceUnit Model -------------------------//
router.post('/conditioncreate',  checkValid('adsettings'), advertiseSettingController.Conditioncreate);
router.get('/condition-datatable', advertiseSettingController.Conditionlist_json);
router.put('/conditionedit/:id', checkValid('adsettings'), advertiseSettingController.Conditionupdate);


// ----------- Faq Model -------------------------//
router.get('/label-datatable', lableController.list_json);
router.put('/label/edit/:id', checkValid('Label'), lableController.update);

router.get('/contact-us-datatable', CommonController.contactUsList)


router.all('/admin/*', function (req, res) {
    res.status(404).send({
        status: 404,
        message: 'API not found',
        data: [],
    });
});

module.exports = router;