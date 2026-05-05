
const express = require("express");
const router = express.Router();
const {
  createIncomeExpense,
  updateIncomeExpense,
  deleteIncomeExpense,
  getDayData,
  getMonthTotal,
  getYearTotal,
  getMonthData,
  getYearData
} = require("../Controllers/IncomeAndExpensesController");

router.post("/:day/:month/:year", createIncomeExpense);
router.patch("/:day/:month/:year", updateIncomeExpense);
router.post("/delete/:day/:month/:year", deleteIncomeExpense);

router.get("/dayData/:day/:month/:year", getDayData);
router.get("/getTotalMonth/:month/:year", getMonthTotal);
router.get("/getTotalYear/:month/:year", getYearTotal);

router.get("/monthData/:month/:year", getMonthData);
router.get("/yearData/:month/:year", getYearData);

module.exports = router;
