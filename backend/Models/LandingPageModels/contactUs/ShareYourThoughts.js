const mongoose = require("mongoose");

const ShareYourThoughtsSchema = new mongoose.Schema({
    firstname: { type: String },
    lastname: { type: String },
    mobileNo: { type: Number },
    comment: { type: String },
    reference: { type: String },
    rating: { type: Number },


})

const ShareYourThoughts = mongoose.model("ShareYourThoughts", ShareYourThoughtsSchema);

module.exports = { ShareYourThoughts }