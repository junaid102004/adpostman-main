const express = require('express');
const authController = require('../../controllers/authController')
const generalSettingsController = require('../../controllers/generalSettingsController')
const bannerController = require('../../controllers/bannerController');
const CommonController = require('../../controllers/CommonController');
const locationController = require('../../controllers/locationController');
const categoryController = require('../../controllers/categoryController');
const cmsPageController = require('../../controllers/cmsPageController');
const faqCategoryController = require('../../controllers/faqCategoryController');
const newsletterController = require('../../controllers/newsletterController');
const faqController = require('../../controllers/faqController');
const faqRequestController = require('../../controllers/faqRequestController')
const PageSectionListController = require('../../controllers/PageSectionListController');
const advertisementController = require('../../controllers/advertisementController');
const businessController = require('../../controllers/businessController');
const blogController = require('../../controllers/blogController');
const testimonialController = require('../../controllers/testimonialController');
const sponsorController = require('../../controllers/sponsorController');
const ourTeamController = require('../../controllers/ourTeamController');
const blogAuthorController = require("../../controllers/blogAuthorController")
const reviewController = require("../../controllers/reviewController")
const userController = require("../../controllers/userController")
const chatController = require('../../controllers/chatController');
const notificationController = require('../../controllers/notificationController');
const planController = require('../../controllers/planController');
const paymentController = require('../../controllers/paymentController');
const addOnPlanController = require('../../controllers/addOnPlanController');
const advertiseSettingController = require("../../controllers/advertiseSettingController")
const promotionPlanController = require('../../controllers/promotionPlanController');

const router = require('express').Router()
const passport = require('passport');
const { showValidationErrors, authCheckCustomer, licenseCheck, customMethods } = require('../../middelwares');
const checkValid = require('../../middelwares/validator');
const Storage = require('../../helpers/storage.js');
const upload = new Storage.uploadTo({ dir: 'customer', isImage: true });
const AdvertisementSettings = new Storage.uploadTo({ dir: 'advertisement' });
const BusinessSettings = new Storage.uploadTo({ dir: 'business' });
const Constants = require('../../helpers/constant');
const session = require('express-session');
const GoogleStrategy = require("passport-google-oauth20").Strategy
const cookieParser = require('cookie-parser');
const { User } = require('../../models');
const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');
const { getCookiesConfig } = require('../../helpers/formValidConfig');
const FacebookStrategy = require("passport-facebook").Strategy

// const AuthCallBack = "http://localhost:3000/"
const AuthCallBack = "https://adpostman-admin.adiyogitechnology.com/"

router.use(session({
    secret: "prSDASSEY", // Replace with a strong secret
    resave: false,
    saveUninitialized: false,
    cookie: getCookiesConfig(), // 24 hours
}));

router.use(passport.initialize());
router.use(passport.session());
// Passport Config
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: '/front/google/callback',
    // authorizationURL: '/client/auth/authorize',
    // tokenURL: '/client/auth/token',
    debug: true,
}, async (accessToken, _, profile, done) => {
   
    if (!accessToken) {
        console.log("Error obtaining access token:", accessToken);
    }
    try {
       
        let user = await User.findOneAndUpdate(
            { email: profile.emails[0].value },
            {
                $setOnInsert: {
                    name: profile.displayName,
                    email: profile.emails[0].value,
                    // profile: profile.photos[0].value,
                    password: bcrypt.hashSync(Math.random().toString(36).slice(-8), 10),
                    slug: uuidv4(),
                },
                $set: { googleId: profile.id }
            },
            { new: true, upsert: true }
        );

        user.accessToken = accessToken;
        if (!user) {
            // console.log("User creation or update failed");
            return done(null, false, { message: "User creation or update failed" });
        }
        return done(null, user);
    } catch (error) {
        console.log("Error during user creation or update:", error);
        return done(error, null);
    }
}));

passport.use(
    new FacebookStrategy(
        {
            clientID: process.env.FACEBOOK_APP_ID,
            clientSecret: process.env.FACEBOOK_APP_SECRET,
            callbackURL: "/front/facebook/callback",
            profileFields: ["id", "displayName", "photos", "email"],
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                const user = await User.findOneAndUpdate(
                    { email: profile.emails[0].value },
                    {
                        $setOnInsert: {
                            name: profile.displayName,
                            email: profile.emails[0].value,
                            // profile: profile.photos[0].value,
                            password: bcrypt.hashSync(Math.random().toString(36).slice(-8), 10),
                            slug: uuidv4(),
                        },
                        $set: { facebookId: profile.id },
                    },
                    { new: true, upsert: true },
                )
                user.accessToken = accessToken
                if (!user) {
                    return done(null, false, { message: "User creation or update failed" })
                }
                return done(null, user)
            } catch (error) {
                return done(error, null)
            }
        },
    ),
)

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));
router.get('/google/callback', passport.authenticate('google', { failureRedirect: AuthCallBack + 'login' }), (req, res) => {
    if (!req.user || !req.user.accessToken) {
        return res.status(400).json({ message: "Authentication failed" });
    }
 
    res.cookie('accessToken', req.user.accessToken, getCookiesConfig());
    res.redirect(AuthCallBack + 'dashboard');
});

router.get("/facebook", passport.authenticate("facebook", { scope: ["email"] }))
router.get(
  "/facebook/callback",
  passport.authenticate("facebook", { failureRedirect: AuthCallBack + "login" }),
  (req, res) => {
    if (!req.user || !req.user.accessToken) {
      return res.status(400).json({ message: "Authentication failed" })
    }

    res.cookie("accessToken", req.user.accessToken, getCookiesConfig())

    res.redirect(AuthCallBack + "dashboard")
  },
)

router.get('/logout', (req, res, next) => {
    req.logout(err => {
        if (err) return next(err);
        req.session.destroy(); // Destroy session
        res.clearCookie('accessToken'); // Clear cookies
        res.redirect(process.env.CLIENT_BASE_URL + 'login'); // Redirect to login
    });
});

router.use(customMethods)

router.get('/profile', authController.getcustomerProfile);

router.use(licenseCheck)
router.post('/login', checkValid('login'), showValidationErrors, authController.customer_login);
router.post('/register', checkValid('register'), showValidationErrors, authController.customer_register);
router.post('/send-otp', checkValid('sendOtp'), showValidationErrors, authController.customersendotp);
router.post('/reset-password', checkValid('resetPassword'), showValidationErrors, authController.customerResetPassword);

router.get('/constant-list/', (req, res) => {
    res.json(Constants); // Send the constants as a JSON response
});
router.get("/adsOption", advertiseSettingController.getAllOption);

// plan --------------------------------------------------
router.get('/plan-datatable', planController.listPlans);

// ADD ON --------------------------------------------------
router.get('/addon-plan-datatable', addOnPlanController.listAddOnPlans);
router.get('/getAddonPlan', addOnPlanController.getAddonPlan);


// ----------- promotion on Plan Model -------------------------//
router.get('/promotion-plan-list', promotionPlanController.getPromotionPlan);

// testimonials 
router.get('/testimonial-datatable', testimonialController.list_json);

// router.get('/country', locationController.country_list);
router.get('/country', locationController.country_json_list);
router.get('/locationDetail/:location/:id', locationController.locationDetail);
router.get('/countryWithState', locationController.countryWithState_list);
router.get('/country-list', locationController.country_list);
router.get('/state', locationController.state_json_list);
router.get('/city', locationController.city_json_list);

router.get('/state-list/:country_id?', locationController.state_list);
router.get('/city-list/:state_id?', locationController.city_list);

router.get('/settings-list/:type', generalSettingsController.listGeneralSetting);
router.get('/settings/:type', generalSettingsController.getGeneralSetting);
// sponsored data
router.get('/sponsor-datatable', sponsorController.list_json);
// our team 
router.get('/ourteam-datatable', ourTeamController.list_json);

// -----------------------BANNER --------------------
router.get('/banner-datatable', bannerController.list);
router.get('/banner-edit/:slug', bannerController.detail);
router.get('/get-banner/:page/:section', bannerController.getBanner);

// ----------------- Cateogry---------------
router.get('/catgoryTree', categoryController.catgoryTree);
router.get('/category/:parent_id?', categoryController.list);
router.get('/category_list_json', categoryController.list_json);

router.get('/category/:id', categoryController.detail);

router.get('/category/slug/:slug', categoryController.detail);

// -------------- Advertisements routes ------------------
router.get('/advertisement-datatable/:anyId?', advertisementController.getAdvertisementList);

router.get('/getAdvertisemente/:id?', advertisementController.getAdvertisement);

// -------------- Business routes ------------------
router.get('/business-datatable/:anyId?', businessController.list_json);
router.get('/getBusinesses/:id?', businessController.getBusinesses);


// ---------------- Currency -------------------------
router.get('/currency-datatable', advertiseSettingController.Currencylist_json);

// ---------------- Price Unit -------------------------
router.get('/priceunit-datatable', advertiseSettingController.PriceUnitlist_json);

// ---------------- Ad Label -------------------------
router.get('/adlabel-datatable', advertiseSettingController.Adlabellist_json);

// ---------------- Condition -------------------------
router.get('/condition-datatable', advertiseSettingController.Conditionlist_json);

// ---------------- Tag -------------------------
router.get('/tag-datatable', advertiseSettingController.Taglist_json);

// -------------- Blog routes ------------------
router.get('/blog-datatable/:category_id?', blogController.list_json);
router.get('/populer_artical_list/:category_id?', blogController.populer_artical_list);
router.get('/blog-datatable/author/:auther_id?', blogController.list_json);
router.get('/getArtical/:id?', blogController.getBlog);

router.get('/blogauthor/:id', blogAuthorController.getBlogauthor);

// -------------- CMS PAGE ------------------
router.get('/cms_page', cmsPageController.list);
router.get('/cms_page/:id', cmsPageController.getPage);
router.get('/cms_page/slug/:slug', cmsPageController.getPage);
router.get('/getCmsPage/:page/:section?', cmsPageController.getCmsPage);

// ------------- Faq ---------------------
router.get('/faqs/:categoryid?', faqController.list);
router.get('/faqCategory', faqCategoryController.list);
router.get('/faqCategory/:id', faqCategoryController.getFaqCategory);
router.post('/send-faq', faqRequestController.create);

// -----News letter ---------------
router.get('/newsletter', newsletterController.list);
router.get('/page-detail/:slug', PageSectionListController.pagedetail);
router.get('/page-list', PageSectionListController.page_list);
router.post('/contact-us', CommonController.addContactUs);

router.get('/section-list/:page_id', PageSectionListController.section_list);
//  Counts
router.get('/commentBlog/:blogId?', CommonController.commentList);
router.get('/review', reviewController.reviewList);
router.post('/viewCount', CommonController.addView);

// Protected Routes..
router.use(authCheckCustomer);

router.get('/logout', authController.logout);
router.post('/change-password', checkValid('changePassword'), showValidationErrors, authController.changePassword);
// router.get('/profile', authController.getcustomerProfile);

// router.post('/update-profile', upload.single('profile'), checkValid('updateProfileUser'), showValidationErrors, authController.updateCustomerProfile);
router.post('/update-profile', upload.single('profile'), showValidationErrors, authController.updateCustomerProfile);
// 
router.post('/update-profile-field', upload.single('file'), authController.updateProfileField);
router.post('/change-profile-image', upload.single('image'), authController.changeProfileImage);
// ---------- Page and Section List Routes-----------------//
router.post('/advertisementsocialAction/:advId', CommonController.socialAction);
router.post('/businessSocialAction/:advId', CommonController.businessSocialAction);

router.post('/review', checkValid('Review'), reviewController.create);

// ------------------- User routes ---------------------------///////
router.get('/user-list', userController.list);
router.get('/user-list-unreadmessge', userController.list_WithUnreadmessge);

// ------------------- Chat routes ---------------------------///////
router.get('/messages/:sender/:receiver', chatController.getChatHistory);

// ---------------- comment --------------------------------
router.post('/commentBlog', checkValid('Comment'), showValidationErrors,CommonController.commentBlog);

// ----------- Newsletter -------------------------//
router.post('/newsletter', checkValid('Newsletter'), showValidationErrors, newsletterController.create)

router.get('/contact-us-datatable', CommonController.contactUsList)

router.post('/createAdspreview/:step?/:id?', AdvertisementSettings.fields([{ name: 'image', maxCount: 5, isImage: true },  { name: 'attachments', maxCount: 1 }]),  checkValid('CreateAdsPreview'), showValidationErrors, advertisementController.createAdvertisementPreview);
router.get('/getAdvertisementPreview/:id?', advertisementController.getAdvertisementPreview);
router.get('/get-advertisement-count', advertisementController.advertisementCount)

router.post('/createBusinessPreview/:step?/:id?', BusinessSettings.fields([{ name: 'logo', maxCount: 1, isImage: true },{ name: 'banner', maxCount: 1, isImage: true },{ name: 'gallery', maxCount: 10, isImage: true },  { name: 'attachments', maxCount: 1 }]),  checkValid('CreateBusinessPreview'), showValidationErrors, businessController.createBusinessPreview);
router.get('/getBusinessPreview/:id?', businessController.getBusinessPreview);
router.get('/getFavoritesBusiness', businessController.getFavouriteBusiness);

router.get('/getFavoritesAds', advertisementController.getFavoritesAds);


router.post('/send-notification', notificationController.create);
router.get('/get-ureadnotification', notificationController.getureadnotification);
router.get('/get-allnotification', notificationController.getuAllnotification);

// ----------------------------- Plan Routes ----------------------------- 
router.post('/plan-purchase', planController.purchasePlan);
router.get('/user-features', planController.userFeatures);
router.get('/user-activeplan', planController.userActivePlanDetails);

// ----------------------------- Add-On Plan Routes ----------------------------- 
router.post('/addon-plan-purchase', addOnPlanController.purchaseAddOnPlan);
router.get('/user-active-addon-plan', addOnPlanController.userActiveAddOnDetails);

// ----------------------------- Promotion Plan Routes ----------------------------- 
router.post('/promotion-plan-purchase', promotionPlanController.purchasePromotionPlan);

router.post('/verify-payment', paymentController.verifyPayment);
router.get('/recent-transaction', paymentController.getAllRecentTransactions);

// Webhook endpoint
router.post('/razorpay-webhook', 
    express.raw({ type: 'application/json' }),
    paymentController.handleWebhook
  );

router.all('/*', function (req, res) {
    res.status(404).send({
        status: 404,
        message: 'API not found',
        data: [],
    });
});


module.exports = router;