const { check } = require('express-validator');
const mongoose = require('mongoose');
module.exports = (method) => {
    switch (method) {
        case "register":
            {
                return [
                    check("name", "Name Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 50 }),
                    check("email", "Invalid Email..!!").not().isEmpty().isEmail().isLength({ min: 6, max: 50 }),
                    check("mobile", "Mobile Number Required.!!").exists().not().isEmpty().isLength({ min: 10, max: 10 }).withMessage("10 Digits Required.").isNumeric().withMessage("Mobile No Must Be Digits Only."),
                    check("country_id", "Country  Required.!!").exists().not().isEmpty(),
                    check("password", "Passowrd  Required.!!").exists().not().isEmpty().isLength({ min: 6, max: 50 }).withMessage("Min 6 Digits Required."),
                ];
            }
            break;
        case "login":
            {
                return [
                    check("mobile", "Mobile Number Required!").exists().not().isEmpty(),
                    check("password", "Password Required!").exists().not().isEmpty(),
                ];
            }
            break;

        case "Review":
            {
                return [
                    check("reference_id", "Reference Id  Required!").exists().not().isEmpty(),
                    check("reference_type", "Reference Type Required!").exists().not().isEmpty(),
                    check("rating", "Rating  Required!").exists().not().isEmpty(),
                    check("title", "Title  Required!").exists().not().isEmpty(),
                    check("comment", "Comment  Required!").exists().not().isEmpty(),
                ];
            }
            break;

        case "sendOtp":
            {
                return [
                    check("mobile", "Mobile Number Required!").exists().not().isEmpty(),
                ];
            }
            break;
        case "loginWithOtp":
            {
                return [
                    check("mobile", "Mobile Number Required!").exists().not().isEmpty(),
                    check("otp", "OTP Required!").exists().not().isEmpty(),
                ];
            }
            break;
        case "resetPassword":
            {
                return [
                    check("mobile", "Mobile Number Required!").exists().not().isEmpty(),
                    check("password", "Password Required!").exists().not().isEmpty(),
                    check("otp", "OTP Required!").exists().not().isEmpty(),
                ];
            }
            break;
        case "changePassword":
            {
                return [
                    check("password", "Password Required!").exists().not().isEmpty(),
                    check("new_password", "New Password Required!").exists().not().isEmpty(),
                ];
            }
            break;
        case "updateProfile":
            {
                return [
                    check("name", "First Name Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 50 }),
                    check("email", "Invalid Email..!!").not().isEmpty().isEmail().isLength({ min: 6, max: 50 }),
                    check("mobile", "Mobile Number Required.!!").exists().not().isEmpty().isLength({ min: 10, max: 10 }).withMessage("10 Digits Required.").isNumeric().withMessage("Mobile No Must Be Digits Only."),
                ];
            }
            break;
        case "updateProfileUser":
            {
                return [
                    check("firstName", "First Name Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 50 }),
                    check("lastName", "Last Name Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 50 }),
                    check("email", "Invalid Email..!!").not().isEmpty().isEmail().isLength({ min: 6, max: 50 }),
                    check("mobile", "Mobile Number Required.!!").exists().not().isEmpty().isLength({ min: 10, max: 10 }).withMessage("10 Digits Required.").isNumeric().withMessage("Mobile No Must Be Digits Only."),
                ];
            }
            break;
        case "BlogAuthor":
            {
                return [
                    check("auther_name", "Auther Name Required..!!").exists().not().isEmpty(),
                    check("about_author", "About Auther Required..!!").exists().not().isEmpty(),
                    check("designation_id", "Designation Required..!!").exists().not().isEmpty()
                        .custom(value => {
                            if (!mongoose.Types.ObjectId.isValid(value)) {
                                throw new Error("Invalid ObjectId format for Designation ID");
                            }
                            return true;
                        }
                        ),
                    check("business_id", "Business Required..!!").exists().not().isEmpty().isEmpty()
                        .custom(value => {
                            if (!mongoose.Types.ObjectId.isValid(value)) {
                                throw new Error("Invalid ObjectId format for Bussiness ID");
                            }
                            return true;
                        }
                        ),
                    check("description", "Description Required..!!").exists().not().isEmpty(),
                ];
            }
            break;
        case "Blog":
            {
                return [
                    check("title", "Title Name Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 100 }),
                    check("sort_description", "Sort description Required..!!").exists().not().isEmpty(),
                    // check("content", "Content Required..!!").exists().not().isEmpty(),
                    check("read_time", "Read Time Required..!!").exists().not().isEmpty(),
                    check("auther_id", "Auther Required..!!").exists().not().isEmpty().isEmpty()
                        .custom(value => {
                            if (!mongoose.Types.ObjectId.isValid(value)) {
                                throw new Error("Invalid ObjectId format for Auther ID");
                            }
                            return true;
                        }
                        ),
                    check("category_id", "Category Required..!!").exists().not().isEmpty().isEmpty()
                        .custom(value => {
                            if (!mongoose.Types.ObjectId.isValid(value)) {
                                throw new Error("Invalid ObjectId format for Category ID");
                            }
                            return true;
                        }
                        ),
                ];
            }
            break;
        case "ContactUs":
            {
                return [
                    check("first_name", "First Name Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 50 }),
                    check("last_name", "Last Name Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 50 }),
                    check("email", "Invalid Email..!!").not().isEmpty().isEmail().isLength({ min: 6, max: 50 }),
                    check("mobile", "Mobile Number Required.!!").exists().not().isEmpty().isLength({ min: 10, max: 10 }).withMessage("10 Digits Required.").isNumeric().withMessage("Mobile No Must Be Digits Only."),
                ];
            }
            break;

        case "CreateAdsPreview":
            {
                return [
                    check("category_id")
                        .if((value, { req }) => parseInt(req.params.step) === 1)
                        .exists().withMessage("Category is required").notEmpty().withMessage("Category cannot be empty"),

                    check("country_id")
                        .if((value, { req }) => parseInt(req.params.step) === 2)
                        .exists().withMessage("Country is required").notEmpty().withMessage("Country cannot be empty"),
                    check("state_id")
                        .if((value, { req }) => parseInt(req.params.step) === 2)
                        .exists().withMessage("State is required").notEmpty().withMessage("State cannot be empty"),
                    check("city_id")
                        .if((value, { req }) => parseInt(req.params.step) === 2)
                        .exists().withMessage("City is required").notEmpty().withMessage("City cannot be empty"),

                    check("title")
                        .if((value, { req }) => parseInt(req.params.step) === 3)
                        .exists().withMessage("Title is required").notEmpty().withMessage("Title cannot be empty"),
                    check("description")
                        .if((value, { req }) => parseInt(req.params.step) === 3)
                        .exists().withMessage("Description is required").notEmpty().withMessage("Description cannot be empty"),
                    check("hour_type")
                        .if((value, { req }) => parseInt(req.params.step) === 3)
                        .exists().withMessage("Open Hour is required").notEmpty().withMessage("Open Hour cannot be empty"),

                    check("name")
                        .if((value, { req }) => parseInt(req.params.step) === 5)
                        .exists().withMessage("Name is required").notEmpty().withMessage("Name cannot be empty"),
                    check("email")
                        .if((value, { req }) => parseInt(req.params.step) === 5)
                        .exists().withMessage("email is required").notEmpty().withMessage("email cannot be empty"),
                    check("phone")
                        .if((value, { req }) => parseInt(req.params.step) === 5)
                        .exists().withMessage("Phone is required").notEmpty().withMessage("Phone cannot be empty"),
                    check("zip")
                        .if((value, { req }) => parseInt(req.params.step) === 5)
                        .exists().withMessage("Zip Code is required").notEmpty().withMessage("Zip Code cannot be empty"),
                    check("address")
                        .if((value, { req }) => parseInt(req.params.step) === 5)
                        .exists().withMessage("Address is required").notEmpty().withMessage("Address cannot be empty"),
                ];
            }
            break;

        case "CreateBusinessPreview":
            {
                return [
                    check("category_id")
                        .if((value, { req }) => parseInt(req.params.step) === 1)
                        .exists().withMessage("Category is required").notEmpty().withMessage("Category cannot be empty"),

                    check("country_id")
                        .if((value, { req }) => parseInt(req.params.step) === 2)
                        .exists().withMessage("Country is required").notEmpty().withMessage("Country cannot be empty"),
                    check("state_id")
                        .if((value, { req }) => parseInt(req.params.step) === 2)
                        .exists().withMessage("State is required").notEmpty().withMessage("State cannot be empty"),
                    check("city_id")
                        .if((value, { req }) => parseInt(req.params.step) === 2)
                        .exists().withMessage("City is required").notEmpty().withMessage("City cannot be empty"),

                    check("business_name")
                        .if((value, { req }) => parseInt(req.params.step) === 3)
                        .exists().withMessage("business name is required").notEmpty().withMessage("business name cannot be empty"),
                    check("story")
                        .if((value, { req }) => parseInt(req.params.step) === 3)
                        .exists().withMessage("Story is required").notEmpty().withMessage("Story cannot be empty"),
                    check("hour_type")
                        .if((value, { req }) => parseInt(req.params.step) === 3)
                        .exists().withMessage("Open Hour is required").notEmpty().withMessage("Open Hour cannot be empty"),

                    check("name")
                        .if((value, { req }) => parseInt(req.params.step) === 5)
                        .exists().withMessage("Name is required").notEmpty().withMessage("Name cannot be empty"),
                    check("email")
                        .if((value, { req }) => parseInt(req.params.step) === 5)
                        .exists().withMessage("email is required").notEmpty().withMessage("email cannot be empty"),
                    check("phone")
                        .if((value, { req }) => parseInt(req.params.step) === 5)
                        .exists().withMessage("Phone is required").notEmpty().withMessage("Phone cannot be empty"),
                    check("zip")
                        .if((value, { req }) => parseInt(req.params.step) === 5)
                        .exists().withMessage("Zip Code is required").notEmpty().withMessage("Zip Code cannot be empty"),
                    check("address")
                        .if((value, { req }) => parseInt(req.params.step) === 5)
                        .exists().withMessage("Address is required").notEmpty().withMessage("Address cannot be empty"),
                ];
            }
            break;

        case "Business":
            {
                return [
                    check("name", "Business Name Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 50 }),
                    check("address", "Business Address Required..!!").exists().not().isEmpty(),
                    // check("business_tag", "Business Tag Required..!!").exists().not().isEmpty(),
                    check("story", "Business story Required..!!").exists().not().isEmpty(),
                    check("email", "Business Email Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 50 }),
                    check("phone", "Business Phone Number Required.!!").exists().not().isEmpty().isLength({ min: 10, max: 10 }).withMessage("10 Digits Required.").isNumeric().withMessage("Mobile No Must Be Digits Only."),
                    check("category_id", "Category Required.!!").exists().not().isEmpty(),
                    check("owner_id", "Owner  Required.!!").exists().not().isEmpty(),
                    check("country_id", "Country Required.!!").exists().not().isEmpty(),
                    check("state_id", "State Required.!!").exists().not().isEmpty(),
                    check("city_id", "City Required.!!").exists().not().isEmpty(),
                    check("opening_hours")
                        .if((value, { req }) => parseInt(req.body.hour_type) === 'true')
                        .exists().withMessage("Opening Hours is required").notEmpty().withMessage("Opening Hours empty"),
                ];
            }
            break;
        case "Advertisement":
            {

                return [
                    check("price", "Price Required..!!").exists().not().isEmpty().isNumeric().withMessage("Price must be a valid number."),
                    check("description", "Business story Required..!!").exists().not().isEmpty(),
                    check("price_type", "Price Type  Required..!!").exists().not().isEmpty().isIn([1, 2]).withMessage("Price type must be one of the following: 'Fixed', 'Percent'"),
                    check("category_id", "Category Required.!!").exists().not().isEmpty(),
                    check("owner_id", "Owner  Required.!!").exists().not().isEmpty(),
                    check("country_id", "Country Required.!!").exists().not().isEmpty(),
                    check("state_id", "State Required.!!").exists().not().isEmpty(),
                    check("city_id", "City Required.!!").exists().not().isEmpty(),
                ];
            }
            break;
        case "CmsPage":
            {
                return [
                    check("title", "Title Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 500 }),
                    check("content", "Content  Required..!!").exists().not().isEmpty(),
                ];
            }
            break;

        case "Role":
            {
                return [
                    check('name').notEmpty().withMessage('Name is required'),
                    // check("status", "Status is required and should be boolean.").exists().not().isEmpty(),
                ];
            }
            break;
        case "Sponsor":
            {
                return [
                    check('name').notEmpty().withMessage('Name is required'),
                    // check("status", "Status is required and should be boolean.").exists().not().isEmpty(),
                ];
            }
            break;

        case "Ourteam":
            {
                return [
                    check('name').notEmpty().withMessage('Name is required'),
                    check('designation').notEmpty().withMessage('designation is required'),
                    // check("status", "Status is required and should be boolean.").exists().not().isEmpty(),
                ];
            }
            break;
        case "Testimonial":
            {
                return [
                    check('name').notEmpty().withMessage('Name is required'),
                    check('title').notEmpty().withMessage('Title is required'),
                    check('rating').notEmpty().withMessage('Rating is required'),
                    check('description').notEmpty().withMessage('description is required'),
                    // check("status", "Status is required and should be boolean.").exists().not().isEmpty(),
                ];
            }
            break;

        case "Newsletter":
            {
                return [
                    check('email').notEmpty().isEmail().withMessage('Email is required'),
                ];
            }
            break;

        case "Comment":
            {
                return [
                    check('comment').notEmpty().withMessage('Comment is required'),
                    check('blogId').notEmpty().withMessage('Blog id is required'),
                ];
            }
            break;
        case "Designation":
            {
                return [
                    check('name').notEmpty().withMessage('Name is required'),
                    // check("status", "Status is required and should be boolean.").exists().not().isEmpty(),
                ];
            }
            break;
        case "FaqCategory":
            {
                return [
                    check('name').notEmpty().withMessage('Name is required'),
                    check('description').notEmpty().withMessage('Description is required'),
                    // check("status", "Status is required and should be boolean.").exists().not().isEmpty(),
                ];
            }
            break;
        case "Faq":
            {
                return [
                    check('question').notEmpty().withMessage('Question is required'),
                    check('andwer').notEmpty().withMessage('Answer is required'),
                ];
            }
            break;
        case "adsettings":
            {
                return [
                    check('question').notEmpty().withMessage('Question is required'),
                    check('andwer').notEmpty().withMessage('Answer is required'),
                ];
            }
            break;
        case "Label":
            {
                return [
                    check('label').notEmpty().withMessage('label is required'),
                    check('type').notEmpty().withMessage('type is required'),
                    check('value').notEmpty().withMessage('value is required'),
                ];
            }
            break;
        case "addSubadmin":
            {
                return [
                    check("firstName", "First Name Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 50 }),
                    check("email", "Invalid Email..!!").not().isEmpty().isEmail().isLength({ min: 6, max: 50 }),
                    check("mobile", "Mobile Number Required.!!").exists().not().isEmpty().isLength({ min: 10, max: 10 }).withMessage("10 Digits Required.").isNumeric().withMessage("Mobile No Must Be Digits Only."),
                    check('roleId').notEmpty().withMessage('Role Id is required'),
                    check('password')
                        .notEmpty().withMessage('Password is required')
                        .isLength({ min: 6 }).withMessage('Password must be at least 8 characters long'),
                ];
            }
            break;
        case "updateSubadmin":
            {
                return [
                    check("firstName", "First Name Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 50 }),
                    check("email", "Invalid Email..!!").not().isEmpty().isEmail().isLength({ min: 6, max: 50 }),
                    check("mobile", "Mobile Number Required.!!").exists().not().isEmpty().isLength({ min: 10, max: 10 }).withMessage("10 Digits Required.").isNumeric().withMessage("Mobile No Must Be Digits Only."),
                    check('roleId').notEmpty().withMessage('Role Id is required'),
                ];
            }
            break;
        case "User":
            {
                return [
                    check('name').notEmpty().withMessage('Name is required'),
                    check('mobile')
                        .notEmpty().withMessage('Mobile number is required')
                        .isMobilePhone().withMessage('Invalid Mobile number format'),
                    check('email')
                        .notEmpty().withMessage('Email is required')
                        .isEmail().withMessage('Invalid email format'),
                    check('gender')
                        .notEmpty().withMessage('Gender is required')
                        .isIn(['Male', 'Female', 'Other']).withMessage('Gender must be "male", "female", or "other"'),
                    check('password')
                        .notEmpty().withMessage('Password is required')
                        .isLength({ min: 6 }).withMessage('Password must be at least 8 characters long'),
                    //  check("status", "Status is required and should be boolean.").exists().not().isEmpty(),
                ];
            }

            break;
        case "updateUser":
            {
                return [
                    check('name').notEmpty().withMessage('Name is required'),
                    check('mobile')
                        .notEmpty().withMessage('Mobile number is required')
                        .isMobilePhone().withMessage('Invalid Mobile number format'),
                    check('email')
                        .notEmpty().withMessage('Email is required')
                        .isEmail().withMessage('Invalid email format'),
                    check('gender')
                        .notEmpty().withMessage('Gender is required')
                        .isIn(['Male', 'Female', 'Other']).withMessage('Gender must be "male", "female", or "other"'),
                    // check("status", "Status is required and should be boolean.").exists().not().isEmpty(),
                ];
            }
            break;
        case "Category":
            {
                return [
                    check('name').notEmpty().withMessage('Name is required'),
                ];
            }
            break;

        case "updateCategory":
            {
                return [
                    check('name').notEmpty().withMessage('Name is required'),
                ];
            }
            break;
        case "retreat":
            {
                return [
                    check("name", "Name Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 50 }),
                    check("short_description", "Short Description Required..!!").exists().not().isEmpty().isLength({ min: 10, max: 500 }),
                    check("location", "Location Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 200 }),
                    check("access", "Access Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 200 }),
                    check("check_in", "Check In Required..!!").exists().not().isEmpty(),
                    check("check_out", "Check out Required..!!").exists().not().isEmpty(),
                    check("status", "status In Required..!!").exists().not().isEmpty(),
                    check("details", "Details Required..!!").exists().not().isEmpty().isLength({ min: 10, max: 5000 }),
                    check('prices.*.amount', 'Amount is required').notEmpty().isFloat({ min: 0 }),
                ];
            }
            break;
        case "banner":
            {
                return [
                    check("title", "Title Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 100 }),
                ];
            }
            break;
        case "discountCouponAdd":
            {
                return [
                    check("name", "Name Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 50 }),
                    check("code", "Code is required and should be alphanumeric between 5 and 20 characters.").exists().not().isEmpty().isLength({ min: 5, max: 20 }),
                    check("discount_amount", "Discount amount should be a positive number between 1 and 1000000.").exists().not().isEmpty().isFloat({ min: 1, max: 1000000 }),
                    check("min_cart_amount", "Minimum cart amount should be a positive number between 1 and 1000000.").exists().not().isEmpty().isFloat({ min: 1, max: 1000000 }),
                    check("discount_amount_usd", "Discount amount (USD) should be a positive number between 1 and 1000000.").exists().not().isEmpty().isFloat({ min: 1, max: 1000000 }),
                    check("min_cart_amount_usd", "Minimum cart amount (USD) should be a positive number between 1 and 1000000.").exists().not().isEmpty().isFloat({ min: 1, max: 1000000 }),
                    check("expaire_date", "Expiry date is required and should be a valid date.").exists().not().isEmpty().isISO8601(),
                    check("max_uses", "Maximum uses should be a positive number between 1 and 1000000.").exists().not().isEmpty().isInt({ min: 1, max: 1000000 }),
                    // check("status", "Status is required and should be boolean.").exists().not().isEmpty(),
                ];
            }
            break;
        case "discountCouponEdit":
            {
                return [
                    check('id', 'Id Required..!!').exists().not().isEmpty(),
                    check("name", "Name Required..!!").exists().not().isEmpty().isLength({ min: 2, max: 50 }),
                    check("code", "Code is required and should be alphanumeric between 5 and 20 characters.").exists().not().isEmpty().isLength({ min: 5, max: 20 }),
                    check("discount_amount", "Discount amount should be a positive number between 1 and 1000000.").exists().not().isEmpty().isFloat({ min: 1, max: 1000000 }),
                    check("min_cart_amount", "Minimum cart amount should be a positive number between 1 and 1000000.").exists().not().isEmpty().isFloat({ min: 1, max: 1000000 }),
                    check("discount_amount_usd", "Discount amount (USD) should be a positive number between 1 and 1000000.").exists().not().isEmpty().isFloat({ min: 1, max: 1000000 }),
                    check("min_cart_amount_usd", "Minimum cart amount (USD) should be a positive number between 1 and 1000000.").exists().not().isEmpty().isFloat({ min: 1, max: 1000000 }),
                    check("expaire_date", "Expiry date required..!!").exists().not().isEmpty(),
                    check("max_uses", "Maximum uses should be a positive number between 1 and 1000000.").exists().not().isEmpty().isInt({ min: 1, max: 1000000 }),
                    // check("status", "Status is required and should be boolean.").exists().not().isEmpty(),
                ];
            }
            break;


        case "booking":
            {
                return [
                    check("retreat_id", "Retreat_id Required..!!").exists().not().isEmpty(),
                    check("single_occupancy", "Single Occupancy Required..!!").exists().not().isEmpty(),
                    check("double_occupancy", "Double Occupancy Required..!!").exists().not().isEmpty(),
                    check("triple_occupancy", "Triple Occupancy Required..!!").exists().not().isEmpty(),
                    check("currency", "Currency Required..!!").exists().not().isEmpty(),
                    check("discount_code", "Discount Code Required..!!").exists().optional({ nullable: true, checkFalsy: false }),
                    check("type", "Booking Type Required..!!").exists().not().isEmpty(),
                ];
            }
            break;

        case "booking-2":
            {
                return [
                    check("package_id", "Package_id Required..!!").exists().not().isEmpty(),
                    check("slot_id", "Slot_id Required..!!").exists().not().isEmpty(),
                    check("currency", "Currency Required..!!").exists().not().isEmpty(),
                    check("discount_code", "Discount Code Required..!!").exists().optional({ nullable: true, checkFalsy: false }),
                ];
            }
            break;

        case "Plan":
            {
                return [
                    check("name", "Name Required..!!").exists().not().isEmpty(),
                    check("type", "Type Required..!!").exists().not().isEmpty().isIn(['free', 'paid']).withMessage("Type must be one of 'free', 'Paid'"),
                    check("monthly.price", "Price Required..!!").exists().not().isEmpty().isNumeric().withMessage("Monthly Price must be a number"),
                    check("monthly.ads_balance", "Ads Balance Required..!!").exists().not().isEmpty().isNumeric().withMessage("Monthly Ads Balance must be a number"),
                    check("yearly.price", "Price Required..!!").exists().not().isEmpty().isNumeric().withMessage("yearly Price must be a number"),
                    check("yearly.ads_balance", "Ads Balance Required..!!").exists().not().isEmpty().isNumeric().withMessage("yearly Ads Balance must be a number"),
                    check("status", "Status Required..!!").exists().not().isEmpty().isBoolean().withMessage("Status must be a boolean"),
                ];
            }
            case "AddOnPlan":
                {
                    return [
                        check("name", "Name Required..!!").exists().not().isEmpty(),
                        check("type", "Type Required..!!").exists().not().isEmpty().isIn(['ads', 'life']).withMessage("Type must be one of 'Ads', 'Life'"),
                        check("price", "Price Required..!!").exists().not().isEmpty().isNumeric().withMessage("Price must be a number"),
                        check("status", "Status Required..!!").exists().not().isEmpty().isBoolean().withMessage("Status must be a boolean"),
                    ];
                }

    }


};