const mongoose = require("mongoose");

const contactUsSchema = new mongoose.Schema({
    firstname: { type: String },
    lastname: { type: String },
    mobileNo: { type: Number },
    subject: { type: String },
    query: { type: String },

})

const contactUs = mongoose.model("ContactUs", contactUsSchema);

module.exports = { contactUs }
