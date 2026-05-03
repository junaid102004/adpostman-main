const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io", // Change for Outlook, Yahoo, etc.
    port: 2525,
    secure: false, // true for 465, false for other ports
    auth: {
        user: "cpcindiasbr@gmail.com",
        pass: "a67fsdfsdfsd",
    },
});

async function sendEmail(to, subject, text) {
    try {
        let info = await transporter.sendMail({
            from: 'cpcindiasbr@gmail.com',
            to,
            subject,
            text,
            html: `<p>${text}</p>`,
            // attachments: [
            //     {
            //         filename: "document.pdf",
            //         path: "./path-to-document.pdf",
            //     },
            // ],
        });

        console.log("Email sent:", info.messageId);
    } catch (error) {
        console.error("Error sending email:", error);
    }
}

module.exports = { sendEmail };
// Usage

