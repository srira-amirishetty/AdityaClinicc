const nodemailer = require("nodemailer");

// Transporter setup for Gmail
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER, // your Gmail
    pass: process.env.GMAIL_PASS  // your Gmail app password
  }
});

const sendEmail = async (to, subject, html) => {
  try {
    await transporter.sendMail({
      from: `"Share Link Service" <${process.env.GMAIL_USER}>`,
      to,
      subject,
      html,
    });
    console.log("Email sent successfully!");
  } catch (err) {
    console.error("Email error:", err);
  }
};

module.exports = sendEmail;
