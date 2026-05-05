const express = require('express')
const {create,updateById,getAll,getById,deleteById } = require('../../../Controllers/LandingPage/ContactUs/CalmYourEczemaNaturally')
const router = express.Router();

router.route('/create').post(create);
router.route('/update/:id').post(updateById)
router.route('/getAll').get(getAll);
router.route('/get/:id').get(getById);
router.route('/delete/:id').delete(deleteById);

module.exports = router