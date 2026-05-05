const mongoose = require("mongoose");

const { Schema, model } = mongoose;

const subServicesSchema = new Schema({
    main_service: { type: String, required: true },
    sub_services: { type: [String], default: [] },
});

const SubServicesModal = model('SubServices', subServicesSchema);

module.exports = SubServicesModal;