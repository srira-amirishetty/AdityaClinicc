const mongoose = require("mongoose");

const callBackSchema = new mongoose.Schema({
    firstname: { type: String },
    lastname: { type: String },
    mobileNo: { type: Number },
    subject: { type: String },
    query: { type: String },

})

const callBack = mongoose.model("CallBack", callBackSchema);

module.exports = { callBack }