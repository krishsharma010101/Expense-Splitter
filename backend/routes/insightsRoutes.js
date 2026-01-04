const express = require("express");
const Group = require("../models/Group");
const User = require("../models/User");
const Expense = require('../models/Expense');
const router = express.Router();

router.get("/", async (req, res) => {
  const userId = req.userId;

  const expenses = await Expense.find({
    $or: [
      { paidBy: userId },
      { splitAmong: userId }
    ]
  }).populate("groupId", "name");

function getMonthKey(date) {
    const d = new Date(date);
    return `${d.getFullYear()}-${d.getMonth() + 1}`; // e.g. 2025-3
  }

  function getWeekKey(date) {
    const d = new Date(date);
    const firstDay = new Date(d.getFullYear(), 0, 1);
    const week = Math.ceil(
      (((d - firstDay) / 86400000) + firstDay.getDay() + 1) / 7
    );
    return `${d.getFullYear()}-W${week}`;
  }

  let totalPaid = 0;
  let totalShare = 0;

  let groupInsights = {};
  let categoryInsights = {};
  let monthlyTrends = {};
  let weeklyTrends = {};

  expenses.forEach(exp => {
    const share = exp.amount / exp.splitAmong.length;
    const groupName = exp.groupId.name;
    const category = exp.category;
    const monthKey = getMonthKey(exp.date);
    const weekKey = getWeekKey(exp.date);

    if (!groupInsights[groupName]) {
      groupInsights[groupName] = { paid: 0, share: 0 };
    }

    if (!categoryInsights[category]) {
      categoryInsights[category] = { paid: 0, share: 0 };
    }
    if (!monthlyTrends[monthKey])
      monthlyTrends[monthKey] = { paid: 0, share: 0 };

    if (!weeklyTrends[weekKey])
      weeklyTrends[weekKey] = { paid: 0, share: 0 };


    if (exp.splitAmong.map(id => id.toString()).includes(userId)) {
      totalShare += share;
      groupInsights[groupName].share += share;
      categoryInsights[category].share += share;
      monthlyTrends[monthKey].share += share;
      weeklyTrends[weekKey].share += share;
    }

    if (exp.paidBy.toString() === userId) {
      totalPaid += exp.amount;
      groupInsights[groupName].paid += exp.amount;
      categoryInsights[category].paid += exp.amount;
      monthlyTrends[monthKey].paid += exp.amount;
      weeklyTrends[weekKey].paid += exp.amount;
    }
  });

  res.json({
    totalPaid,
    totalShare,
    net: totalPaid - totalShare,
    groupInsights,
    categoryInsights,
    monthlyTrends,
    weeklyTrends
  });
});



module.exports = router;