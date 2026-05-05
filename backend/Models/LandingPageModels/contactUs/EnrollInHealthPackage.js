const mongoose = require("mongoose");

const EnrollInHealthPackageSchema = new mongoose.Schema({
    firstname: { type: String },
    lastname: { type: String },
    mobileNo: { type: Number },
    address: { type: String },
    city: { type: String },
    state: { type: String },
    country: { type: String },
    gender: { type: String },
    pincode: { type: Number },
    packageName: { type: String },

})

const EnrollInHealthPackage = mongoose.model("EnrollInHealthPackage", EnrollInHealthPackageSchema);

module.exports = { EnrollInHealthPackage }