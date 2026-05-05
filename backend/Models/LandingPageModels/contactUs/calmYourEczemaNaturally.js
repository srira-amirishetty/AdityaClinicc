const mongoose = require("mongoose");

const calmYourEczemaNaturallySchema = new mongoose.Schema({
    name: { type: String },
    mobileNo: { type: Number },
    query: { type: String },
    ailment: { type: String },

})

const calmYourEczemaNaturally = mongoose.model("calmYourEczemaNaturally",calmYourEczemaNaturallySchema);

module.exports = { calmYourEczemaNaturally }