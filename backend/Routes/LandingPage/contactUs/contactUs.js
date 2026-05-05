const express = require('express')
const {createcontactUs,updatecontactUsById,getAllcontactUs,getcontactUsById,deletecontactUsById } = require('../../../Controllers/LandingPage/ContactUs/contactUs')
const router = express.Router();

router.route('/create').post(createcontactUs);
router.route('/update/:id').post(updatecontactUsById)
router.route('/getAll').get(getAllcontactUs);
router.route('/get/:id').get(getcontactUsById);
router.route('/delete/:id').delete(deletecontactUsById);

module.exports = router