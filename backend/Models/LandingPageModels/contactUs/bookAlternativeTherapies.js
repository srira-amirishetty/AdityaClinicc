const mongoose = require("mongoose");

const bookAlternativeTherapiesSchema = new mongoose.Schema({
    firstname: { type: String },
    lastname: { type: String },
    mobileNo: { type: Number },
    address: { type: String },
    city: { type: String },
    state: { type: String },
    country: { type: String },
    gender: { type: String },
    pincode: { type: Number },
    therapyName: { type: String },
})

const bookAlternativeTherapies = mongoose.model("bookAlternativeTherapies", bookAlternativeTherapiesSchema );

module.exports = { bookAlternativeTherapies }