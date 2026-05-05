const mongoose = require("mongoose");

const didNotFindYourQuestionsSchema = new mongoose.Schema({
    firstname: { type: String },
    lastname: { type: String },
    mobileNo: { type: Number },
    subject: { type: String },
    query: { type: String },  

})

const didNotFindYourQuestions = mongoose.model("DidNotFindYourQuestions", didNotFindYourQuestionsSchema);

module.exports = { didNotFindYourQuestions }