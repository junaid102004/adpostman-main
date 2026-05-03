const { Admin, User, Otp, PlanPurchase, Plan } = require("../models");
const bcrypt = require('bcrypt');
const { sendSms, generateOTP } = require("../helpers");
const Storage = require('../helpers/storage.js');
const { getCookiesConfig } = require("../helpers/formValidConfig");
const AdminPermission = require("../models/AdminPermission");
const jwt = require('jsonwebtoken');

const { v4: uuidv4 } = require('uuid');
const { default: axios } = require("axios");
const AuthCallBack = "http://localhost:3000/"
// const AuthCallBack = "https://adpostman-admin.adiyogitechnology.com/"

exports.googleAuthCallback = (req, res) => {
    const token = req.user.getToken()
    res.redirect(`${AuthCallBack}/login?token=${token}`)
}

exports.googleAuthFailure = (req, res) => {
    return res.status(401).json({
        status: false,
        message: "Google authentication failed",
        data: [],
    })
}

exports.login = async (req, res) => {
    try {
        const { mobile, password, device_token, device_id } = req.body;

        let user = await Admin.findOne({ mobile, deletedAt: null }).populate('roleId');
   console.log("useruser",user)
        if (user && user.checkPassword(password)) {
            if (!user.status)
                return res.json({
                    'status': false,
                    'message': "Your account is blocked..!!",
                    'data': []
                });

            const token = user.getToken();
            console.log("token::>>",token)
            if (device_token || device_id) {
                if (device_token) user.device_token = device_token;
                if (device_id) user.device_id = device_id;
                await user.save();
            }

            res.cookie('accessToken', token, getCookiesConfig());
            let permissions = [];

            if (user.roleId) {
                permissions = await AdminPermission.find({ userId: user._id });
            }

            return res.json({
                'status': true,
                'message': "Login Successfully..!!",
                'data': { user, permissions }
            });
        } else {
            return res.json({
                'status': false,
                'message': "Invalid Credentials..!!",
                'data': []
            });
        }
    } catch (error) {

        return res.someThingWentWrong(error);
    }
}

exports.customer_register = async (req, res) => {
    try {
        const { email, mobile } = req.body;
        const existingUser = await User.findOne({ $or: [{ email: email }, { mobile: mobile }] });
        if (existingUser) {
            return res.json({
                status: false,
                message: "User already exists with the provided email or mobile number.",
                data: []
            });
        }
        let data = req.body;
        data.slug = uuidv4();
        data.password = await bcrypt.hash(data.password, 10);
        const user = await User.create(data);

        // Assign free plan to the new user
        const freePlan = await Plan.findOne({ type: 'free', status: 1, deletedAt: null });
        if (freePlan) {
            const purchaseDate = new Date();
            const expiryDate = null
            
            const planPurchase = new PlanPurchase({
                user_id: user?._id,
                plan_id: freePlan?._id,
                plan_price: freePlan?.monthly?.price,
                plan_duration: freePlan?.monthly?.duration,
                ads_balance: freePlan?.monthly?.ads_balance,
                features: freePlan?.features,
                purchase_date: purchaseDate,
                expiry_date: expiryDate,
                status: 1
            });
            await planPurchase.save();
        }

        return res.json({
            status: true,
            message: "Register Successfully..!!",
            data: { user }
        });
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.customer_login = async (req, res) => {
    try {
        console.log("body ka console",req.body)
        const { mobile, password, device_token, device_id } = req.body;
  console.log("device_token",device_token)
        let user = await User.findOne({
            $or: [{ email: mobile }, { mobile }],
            deletedAt: null,
        });

        if (!user) {
            return res.json({
                status: false,
                message: "Invalid Credentials..!!",
                data: [],
            });
        }

        if (user && user.checkPassword(password)) {
            if (!user.status) {
                return res.json({
                    status: false,
                    message: "Your account is blocked..!!",
                    data: [],
                });
            }

            const token = user.getToken();

            // if (device_token || device_id) {
            //     if (device_token) user.device_token = device_token;
            //     if (device_id) user.device_id = device_id;
            //     await user.save();
            // }

            res.cookie('accessToken', token, getCookiesConfig());

            return res.json({
                status: true,
                message: "Login Successfully..!!",
                data: token,
            });
        } else {
            return res.json({
                status: false,
                message: "Invalid Credentials..!!",
                data: [],
            });
        }
    } catch (error) {
        return res.status(500).json({ status: false, message: "Something went wrong" });
    }
};

exports.logout = async (req, res) => {
    try {
        res.cookie('accessToken', '', getCookiesConfig());
        res.status(200).send({ status: true, message: 'Logout successful', data: [] });
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.sendotp = async (req, res) => {
    try {

        const { mobile } = req.body;
        let user = await Admin.findOne({ mobile, deletedAt: null });
        if (!user)
            return res.json({
                'status': false,
                'message': "Invalid Mobile Number..!!",
                'data': []
            });


        let otp = generateOTP(6);
        let result = await sendSms(user.mobile, otp)
        if (result) {
            await Otp.find({ phone_no: mobile }).deleteOne();
            await Otp.create({ phone_no: mobile, otp });
            return res.json({
                'status': true,
                'message': "OTP sent Successfully..!!",
                'data': []
            });
        } else {
            return res.status(403).json({
                status: false,
                message: "OTP can't be sent, Please try after some time..!!",
                data: []
            });
        }
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.customersendotp = async (req, res) => {
    try {

        const { mobile } = req.body;
        let user = await User.findOne({ mobile, deletedAt: null });
        if (!user)
            return res.json({
                'status': false,
                'message': "Invalid Mobile Number..!!",
                'data': []
            });

        let otp = generateOTP(6);

        // Set expiration time (e.g., 5 minutes from now)
        const expirationTime = new Date();
        expirationTime.setMinutes(expirationTime.getMinutes() + 1);

        // Send OTP via SMS (you may replace this with your actual SMS sending logic)
        let result = await sendSms(user.mobile, otp);
        if (result) {
            // Delete any previous OTP for this phone number
            await Otp.deleteOne({ phone_no: mobile });
            await Otp.create({ phone_no: mobile, otp, expiresAt: expirationTime });

            return res.json({
                'status': true,
                'message': "OTP sent Successfully..!!",
                'data': [otp]
            });
        } else {
            return res.status(403).json({
                status: false,
                message: "OTP can't be sent, Please try after some time..!!",
                data: []
            });
        }
    } catch (error) {
        return res.someThingWentWrong(error);
    }
};

exports.resetPassword = async (req, res) => {
    try {

        const { mobile, password, otp } = req.body;
        let user = await Admin.findOne({ mobile, deletedAt: null });
        if (!user)
            return res.json({
                'status': false,
                'message': "Invalid Mobile Number..!!",
                'data': []
            });

        let otpRecord = await Otp.findOne({ phone_no: mobile, otp });
        if (!otpRecord)
            return res.json({
                'status': false,
                'message': "Invalid OTP..!!",
                'data': []
            });

        if (otpRecord.createdAt.getTime() + 600000 <= new Date().getTime()) {
            return res.json({
                'status': false,
                'message': "OTP expired..!!",
                'data': []
            });
        }

        user.password = bcrypt.hashSync(password, 10);
        await user.save();
        await Otp.find({ phone_no: mobile }).deleteOne();
        return res.json({
            'status': true,
            'message': "Password Updated Successfully..!!"
        });
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.customerResetPassword = async (req, res) => {
    try {
        const { mobile, password, otp } = req.body;

        // Find user by mobile number
        let user = await User.findOne({ mobile, deletedAt: null });
        if (!user) {
            return res.json({
                'status': false,
                'message': "Invalid Mobile Number..!!",
                'data': []
            });
        }

        // Find OTP record by phone number and OTP
        let otpRecord = await Otp.findOne({ phone_no: mobile, otp });
        if (!otpRecord) {
            return res.json({
                'status': false,
                'message': "Invalid OTP..!!",
                'data': []
            });
        }

        // Check if OTP has expired (using expiresAt field)
        if (otpRecord.expiresAt.getTime() <= new Date().getTime()) {
            return res.json({
                'status': false,
                'message': "OTP expired..!!",
                'data': []
            });
        }

        // Hash the new password and update the user's password
        user.password = bcrypt.hashSync(password, 10);
        await user.save();

        // Delete the OTP record to prevent reuse
        await Otp.deleteOne({ phone_no: mobile, otp });

        return res.json({
            'status': true,
            'message': "Password Updated Successfully..!!"
        });
    } catch (error) {
        return res.someThingWentWrong(error); // Ensure you have this function defined
    }
};

exports.changePassword = async (req, res) => {
    try {
        const { password, new_password } = req.body;
        if (!bcrypt.compareSync(password, req.admin.password))
            return res.json({
                'status': false,
                'message': "Invalid Old Password..!!",
                'data': []
            });

        if (bcrypt.compareSync(new_password, req.admin.password))
            return res.json({
                'status': false,
                'message': "New Password can't be same as Old Password..!!",
                'data': []
            });

        if (!req.admin.status)
            return res.json({
                'status': false,
                'message': "Your account is blocked..!!",
                'data': []
            });

        req.admin.password = bcrypt.hashSync(new_password, 10);
        await req.admin.save();
        return res.json({
            status: true,
            message: "Password Changed Successfully..!!",
            data: []
        });
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.updateProfile = async (req, res) => {
    try {

        const { name, email, mobile } = req.body;
        req.admin.name = name;
        req.admin.email = email;
        req.admin.mobile = mobile;
        if (req.file) req.admin.image = req.file.filename
        await req.admin.save();

        return res.json({
            status: true,
            message: "Profile Updated Successfully..!!",
            data: req.admin.toJSON()
        });
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.updateCustomerProfile = async (req, res) => {
    try {

        const data = req.body;
        if (data.password) {
            return res.json({
                status: false,
                message: "Password Cannot be updated on this place",
                data: []
            });
        }

        if (req.files?.profile?.[0]?.filename) {
            Storage.deleteFile(`${record?.profile}`);
            data.profile = req.files?.profile?.[0]?.filename;
        }
        await req.admin.updateOne(data);
        return res.json({
            status: true,
            message: "Profile Updated Successfully..!!",
            data: req.admin.toJSON()
        });
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.updateProfileField = async (req, res) => {
    try {
        const { key } = req.body;

        let value;

        if (req.file != undefined) {
            Storage.deleteFile(req.admin?.profile);
            let user = await User.findOneAndUpdate(
                { _id: req.admin?._id, deletedAt: null },
                { $set: { profile: req.file.filename } },
                { new: true }
            );
            return res.successUpdate(user);
        }

        if (req.file) {
            value = req.file.filename;
            if (key === 'profile') {
                Storage.deleteFile(req.admin.profile);
            }
        } else {
            value = req.body.value;
        }

        // Handle social_profile updates
        let updateData;
        if (key.startsWith('social_profile.')) {
            // Extract the nested field (e.g., 'website', 'facebook')
            const nestedField = key.split('.')[1];
            console.log("nestedField", nestedField)
            updateData = { [`social_profile.${nestedField}`]: value };
        } else {
            updateData = { [`${key}`]: value };
        }

        console.log("updateData", updateData);

        const updatedUser = await User.findOneAndUpdate(
            { _id: req.admin._id, deletedAt: null },
            { $set: updateData }, // Use $set to update only the specified fields
            { new: true, runValidators: true }
        );

        console.log("updatedUser", updatedUser);

        if (!updatedUser) {
            return res.status(404).json({
                status: false,
                message: "User not found",
                data: []
            });
        }

        res.status(200).json({
            status: true,
            message: "Profile updated successfully",
            data: updatedUser
        });

    } catch (error) {
        console.error("Error updating profile:", error);
        res.status(500).json({
            status: false,
            message: "An error occurred while updating your profile",
            data: []
        });
    }
};

exports.changeProfileImage = async (req, res) => {
    try {

        if (req.file != undefined) {
            Storage.deleteFile(req.admin?.image)

            let admin = await Admin.findOneAndUpdate({ _id: req.admin_id, deletedAt: null }, { $set: { image: req.file.filename } }, { new: true });
            return res.successUpdate(admin);
        } else {
            return res.status(422).json({
                status: false,
                message: 'Please provide image file.',
                data: []
            });
        }
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

exports.getProfile = async (req, res) => {
    try {
        let permission = [];
        let user = req.admin.toJSON()
        if (user.roleId) permission = await AdminPermission.find({ userId: user._id });

        const permissions = permission.reduce((acc, item) => {
            acc[item.module] = item;
            return acc;
        }, {});
        // console.log({user,permissions})
        return res.json({
            status: true,
            message: "Successfully..!!",
            data: { user, permissions }
        });
    } catch (error) {
        return res.someThingWentWrong(error);
    }
}

// exports.getcustomerProfile = async (req, res) => {
//     try {
//         // const token = req.cookies;
//         console.log("Cookies:", req.cookies);
//         // console.log("req.admin:", req.admin);

//         const token = req.cookies.accessToken;
//         console.log("token", token)
//         if (!token) {
//             return res.status(401).json({ status: false, message: "Unauthorized" });
//         }
//         // const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         // const decoded = jwt.decode(token);
//         const decoded = jwt.verify(token);
//         console.log("Decoded token:", decoded);
//         console.log("Decoded ID:", decoded?.id);

//         User.findById(decoded.id, (err, user) => {
//             if (err || !user) {
//                 return res.status(404).json({ status: false, message: "User not found" });
//             }
//             return res.status(200).json({ status: true, message: "User fetched", data: user });
//         });

//         // // let user = req.admin.toJSON()
//         // return res.json({
//         //     status: true,
//         //     message: "Successfully..!!",
//         //     data: { user }
//         // });
//     } catch (error) {
//         return res.someThingWentWrong(error);
//     }
// }

exports.getcustomerProfile = async (req, res) => {
    try {
        const token = req.cookies?.accessToken;

        if (!token) {
            return res.status(401).json({ status: false, message: "Unauthorized - Token Missing" });
        }

        let user = null;

        // Validate Google OAuth token
        try {
            const googleResponse = await axios.get('https://www.googleapis.com/oauth2/v3/tokeninfo', {
                params: { access_token: token },
                timeout: 5000,
            });

            if (googleResponse.data?.sub) {
                const googleEmail = googleResponse.data.email;
                user = await User.findOne({ email: googleEmail });
            } else {
                throw new Error("Invalid Google token");
            }
        } catch (googleError) {
            console.warn("Google token validation failed. Trying Facebook and JWT.", googleError.message);

            // Validate Facebook OAuth token
            try {
                const fbResponse = await axios.get(`https://graph.facebook.com/me`, {
                    params: {
                        access_token: token,
                        fields: 'id,name,email',
                    },
                    timeout: 5000,
                });

                if (fbResponse.data?.id) {
                    user = await User.findOne({ email: fbResponse.data.email });
                } else {
                    throw new Error("Invalid Facebook token");
                }
            } catch (fbError) {
                console.warn("Facebook token validation failed. Trying JWT.", fbError.message);

                // Validate JWT token
                try {
                    const decoded = jwt.verify(token, process.env.ENCRYPTION_KEY_ADMIN, {
                        algorithms: ["HS256"],
                        maxAge: "1h",
                    });

                    user = await User.findById(decoded.subject);

                    if (!user) {
                        throw new Error("User not found for provided JWT");
                    }
                } catch (jwtError) {
                    console.error("JWT token validation failed:", jwtError.message);
                    return res.status(401).json({ status: false, message: "Invalid or expired token" });
                }
            }
        }

        if (!user) {
            return res.status(404).json({ status: false, message: "User not found" });
        }

        const { password, ...safeUser } = user.toObject();

        return res.status(200).json({
            status: true,
            message: "User profile fetched successfully",
            data: safeUser,
        });

    } catch (error) {
        console.error("Error in getcustomerProfile:", error.message);
        return res.status(500).json({ status: false, message: "Internal Server Error" });
    }
};


