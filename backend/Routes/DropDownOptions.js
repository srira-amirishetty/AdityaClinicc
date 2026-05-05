const express = require("express");
const router = express.Router();
const dropdown = require("../Controllers/DropDownOptions");

router.get("/" ,dropdown.getVariables);
router.post("/addVariables",dropdown.addVariables);
router.post("/deleteVariables" ,dropdown.deleteVariables);


module.exports = router;