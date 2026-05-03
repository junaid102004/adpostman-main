    require("dotenv").config();
    require('./src/database/connect');
    const express = require('express');
    const cors = require('cors');
    const https = require('https');
    const http = require('http');
    const fs = require('fs');
    const path = require('path');
    const session = require('express-session');
    const passport = require('passport')
    const cookieParser = require('cookie-parser');
    const cookieSession = require("cookie-session");
    const passportStrategy = require("./passport")
    const socketSetup = require("./src/helpers/socket");
    // create new express app and save it as "app"
    const app = express();
    // const cookieParser = require('cookie-parser');
    app.use(cookieParser(process.env.ENCRYPTION_KEY)); // Use the secret from .env


    app.use(cors({
        origin: process.env.CLIENT_BASEURL ? process.env.CLIENT_BASEURL.split(',') : "*",
        credentials: true,
    }));

    // app.use(
    //     session({
    //       secret: "cyberwolve",
    //       resave: false,
    //       saveUninitialized: false,
    //       cookie: {
    //         secure: false, // Use true if HTTPS is enabled
    //         maxAge: 24 * 60 * 60 * 1000, // Session expiration in milliseconds (1 day)
    //       },
    //     }),
    //   ) 

    //   app.use((req, res, next) => {
    //     if (req.session && !req.session.regenerate) {
    //       req.session.regenerate = (cb) => {
    //         cb()
    //       }
    //     }
    //     if (req.session && !req.session.save) {
    //       req.session.save = (cb) => {
    //         cb()
    //       }
    //     }
    //     next()
    //   })

    // app.use(passport.initialize());
    // app.use(passport.session());


    // parse requests of content-type - application/json
    app.use(express.json({ type: "application/json", limit: "50mb" }));

    // parse requests of content-type - application/x-www-form-urlencoded
    app.use(express.urlencoded({ extended: true, limit: "50mb" }));

    // parse cookie from request.
    app.use(cookieParser()); // secure: false, domain: undefined 

    // Serve Static Files
    app.use("/uploads", express.static('public/uploads'));
    app.all("/uploads/*", (req, res) => res.sendFile(path.resolve(__dirname, './public/uploads/img-not-found.png')));

    // routes
    app.get("/", async (req, res) => res.json({ status: true, message: "Api Working fine..!!" }));
    app.use('/api-v1', require('./src/routes/index.routes'));
    app.use("/front/", require("./src/routes/front/index.routes"));

    // Listen both http & https ports
    const PORT = parseInt(process.env.PORT) || 9000;
    const httpServer = http.createServer(app);

    if (process.env.IS_HTTPS === 'true') {
        https.createServer({
            key: fs.readFileSync(process.env.CERTIFICATE_KEY_FILE_PATH),
            cert: fs.readFileSync(process.env.CERTIFICATE_FILE_PATH),
            ca: fs.readFileSync(process.env.CERTIFICATE_BUNDLE_FILE_PATH),
        }, app).listen(PORT, () => console.log(`https Server is running on port ${PORT}.`));
        socketSetup(httpServer);
    } else {
        httpServer.listen(PORT, () => console.log(`http Server is running on port ${PORT}.`));
        socketSetup(httpServer);
    }

