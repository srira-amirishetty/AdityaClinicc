const express = require('express');
const router = express.Router();
const { sendDirectLinkToGmail,sendRouteLink,getRouteLink } = require("../Controllers/Sharelinks");

router.route('/Gmail').post(sendDirectLinkToGmail);
router.route('/sendroute').post(sendRouteLink);
router.route("/:token").get(getRouteLink)

module.exports = router;
