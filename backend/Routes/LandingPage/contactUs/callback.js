const express = require('express')
const {createcallback,updatecallBackById,getAllcallBacks,getcallbackById,deletecallbackById } = require('../../../Controllers/LandingPage/ContactUs/callBack')
const router = express.Router();

router.route('/create').post(createcallback);
router.route('/update/:id').post(updatecallBackById)
router.route('/getAll').get(getAllcallBacks);
router.route('/get/:id').get(getcallbackById);
router.route('/delete/:id').delete(deletecallbackById);

module.exports = router