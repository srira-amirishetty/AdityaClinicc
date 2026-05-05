const { default: mongoose } = require("mongoose");
const DropDownModal = require("../Models/DropDownModel");

exports.getVariables = async (req, res) => {
  try {
    const dropdown = await DropDownModal.find({}, {  _id:0, __v:0});
    if (!dropdown) {
      return res.status(404).json({ message: "dropdown not found" }); // Add return here
    }

    // console.log(dropdown);

    // Return the document as JSON
    res.json({ data: dropdown, message: "data sent" });
  } catch (error) {
    console.log(error.message);
    res.status(404).json({ message: "dropdown error at get variables" });
  }
};


exports.addVariables = async (req, res) => {
  try {
    const { name, value } = req.body;

    let dropdown = await DropDownModal.findOne();
    if (!dropdown) {
      dropdown = new DropDownModal({
        status_of_enquiry: [],
        age_group: [],
        blood_group: [],
        gender: [],
        marital_status: [],
        mother_tongue: [],
        education: [],
        states_in_india: [],
        type_of_patient: [],
        family: [],
        status_by_treatment: [],
        profession: [],
        mode_of_payment: [],
        reference_for_enquiry: [],
        location_of_patients: [],
        patient_reference: [],
        status_by_appointment: [],
        country: [],
        industry: [],
        primary_diagnosis: [],
        secondary_diagnosis: [],
        tertiary_diagnosis: [],
        primary_sub_diagnosis: [],
        secondary_sub_diagnosis: [],
        tertiary_sub_diagnosis: [],
        potency:[],
        duration:[]
      });
    }

    if(!name){
      return res.status(400).json({ message: "Select select category" });
    }
    if (!dropdown[name]) {
      return res.status(400).json({ message: "Invalid category name" });
    }    

      dropdown?.[name].push(value);
    
    await dropdown.save();
    res.status(200).json({ response: true });
  } catch (e) {
    console.log(e.message);
    res.status(400).json({ message: "dropdown error at add variables" });
  }
};

exports.deleteVariables = async (req, res) => {
  try {
    const { name, value } = req.body.data;

    console.log("Received delete request:", req.body,name,value);

    const document = await DropDownModal.findOne();

    if (!document) {
      throw new Error("Document not found");
    }
    if (!Array.isArray(document[name])) {
      throw new Error(`Field ${name} is not an array`);
    }
    const index = document[name].indexOf(value);
    if (index === -1) {
      console.log(`Value not found in ${name}:`, value);
    }
    document[name].splice(index, 1);
    await document.save();
    res.json({ response: true });
  } catch (e) {
    console.log(e.message);
    res.json({
      message: "dropdown error at delete variables",
      response: false,
    });
  }
};

