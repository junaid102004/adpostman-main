const jwt = require("jsonwebtoken");
const axios = require("axios");
const { User } = require("../models");
const { INVALID_ACCESS_TOKEN, INVALID_USER } = require("../languages/english");

async function verifyGoogleToken(token) {
    try {
        token  = token.replace('Bearer ', '')
        const response = await axios.get('https://www.googleapis.com/oauth2/v3/tokeninfo', { params: { access_token: token }, timeout: 5000 });
        if (response.data?.sub) return response.data.email;
    } catch (error) {
        // console.warn("Google token validation failed:", error.message);
    }
    return null;
}

async function verifyFacebookToken(token) {
    try {
        const response = await axios.get(`https://graph.facebook.com/me`, { params: { access_token: token, fields: 'id,email' }, timeout: 5000 });
        if (response.data?.id) return response.data.email;
    } catch (error) {
        // console.warn("Facebook token validation failed:", error.message);
    }
    return null;
}

function verifyJwtToken(token) {
    try {
        const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.ENCRYPTION_KEY_ADMIN);
        return decoded.subject;
    } catch (error) {
        // console.error("JWT token validation failed:", error.message);
        return null;
    }
}

module.exports = async (req, res, next) => {
    try {
        let token = req.cookies.accessToken || req.headers['authorization'];
        
        if (!token) {
            return res.status(401).json({ status: false, message: "No token provided.", data: [] });
        }

        let email = await verifyGoogleToken(token) || await verifyFacebookToken(token);
        let user;

        if (email) {
            user = await User.findOne({ email, deletedAt: null });
        } else {
            const userId = verifyJwtToken(token);
            if (userId) user = await User.findOne({ _id: userId, deletedAt: null });
        }

        if (!user) {
            return res.status(401).json({ status: false, message: INVALID_USER, data: [] });
        }

        if (!user.status) {
            return res.status(401).json({ status: false, message: "Customer account is blocked.", data: [] });
        }

        req.admin = user;
        req.admin_id = user._id;
        next();
    } catch (error) {
        return res.status(401).json({ status: false, message: INVALID_ACCESS_TOKEN, data: error.message });
    }
};
