const express = require("express");
const sendDirectLink = require("../config/mailer");
const crypto = require("crypto");
const ShareLinks = require("../Models/ShareLinks");

// Direct (non-expiring) link sender
const sendDirectLinkToGmail = async (req, res) => {
  try {
    const { email,link } = req.body;

    // Your static webpage link (hosted file)
    const directLink = link; 

    console.log("Direct Link:", directLink); // Log the direct link for debugging

    await sendDirectLink(email, directLink);

    res.json({ message: "Direct link sent to Gmail" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error sending email");
  }
};

const sendRouteLink = async (req, res) => {
  try {

        const { email,filePath } = req.body;
        console.log(email)
    const token = crypto.randomBytes(16).toString("hex");
    const expiresAt = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000);

    const link = `https://admin.adityahomoeopathicclinic.com/api/shareLink/${token}`;

        if (email) {
      await sendDirectLink(
        email,
        "Your Temporary Access Link",
        `<p>Hello,</p>
         <p>Here is your access link (valid for 3 days):</p>
         <a href="${link}">${link}</a>
         <p>After 3 days this link will expire automatically.</p>`
      );
    }

    const newLink = new ShareLinks({
      token,
      filePath: filePath || "page.html",
      expiresAt,
    });

    await newLink.save()

    res.json({ link, message: "Link generated and email sent (if provided)" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error generating link");
  }
};

const getRouteLink = async (req, res) => {
  try {
    const { token } = req.params;
    console.log("Token received:", token); // Log the received token for debugging
    const link = await ShareLinks.findOne({ token });

    if (!link) {
      return res.status(404).send("Invalid link");
    }

    if (new Date() > link.expiresAt) {
      return res.status(410).send("This link has expired");
    }

    res.redirect(link.filePath)
    
  } catch (err) {
    console.error(err);
    res.status(500).send("Error serving link");
  }
};

module.exports = {
  sendDirectLinkToGmail,
  sendRouteLink,
  getRouteLink
};
