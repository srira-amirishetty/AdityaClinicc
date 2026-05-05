const mongoose = require("mongoose");

const { Schema, model } = mongoose;

const DropDownSchema = new Schema({
  status_of_enquiry: [String],
  age_group: [String],
  blood_group: [String],
  gender: [String],
  marital_status: [String],
  mother_tongue: [String],
  education: [String],
  states_in_india: [String],
  type_of_patient: [String],
  family: [String],
  status_by_treatment: [String],
  profession: [String],
  mode_of_payment: [String],
  reference_for_enquiry: [String],
  location_of_patients: [String],
  patient_reference: [String],
  status_by_appointment: [String],
  country: [String],
  industry: [String],
  primary_diagnosis: [String],
  secondary_diagnosis: [String],
  tertiary_diagnosis: [String],
  primary_sub_diagnosis: [String],
  secondary_sub_diagnosis: [String],
  tertiary_sub_diagnosis: [String],
  potency:[String],
  duration:[String]
});
const DropDownModal = model('DropDown', DropDownSchema);


module.exports = DropDownModal;
