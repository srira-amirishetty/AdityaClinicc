const mongoose = require("mongoose");

const submitYourTestimonialSchema = new mongoose.Schema({
    firstname: { type: String },
    lastname: { type: String },
    mobileNo: { type: Number },
    subject: { type: String },
    feedback: { type: String },
    rating: { type: Number },
    image: { type: String },

})

const submitYourTestimonial = mongoose.model("SubmitYourTestimonial", submitYourTestimonialSchema);

module.exports = { submitYourTestimonial }