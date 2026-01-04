const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");

router.get("/", async (req, res) => {
  try {
    const { groupId } = req.query;

    if (!groupId) {
      return res.status(400).json({ msg: "groupId is required" });
    }

    const expenses = await Expense.find({ groupId })
      .populate("paidBy", "name")
      .populate("splitAmong", "name");

    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.post("/", async (req, res) => {
  const expense = new Expense({
    ...req.body,
    groupId: req.body.groupId
  });

  await expense.save();

  const populatedExpense = await Expense.findById(expense._id)
    .populate("paidBy", "name")
    .populate("splitAmong", "name");

  res.status(201).json(populatedExpense);
})
router.delete("/:expenseId",  async (req, res) => {
  const expense = await Expense.findById(req.params.expenseId);

  if (!expense) {
    return res.status(404).json({ msg: "Expense not found" });
  }

  if (expense.paidBy.toString() !== req.userId) {
    return res.status(403).json({ msg: "You can delete only your expense" });
  }

  await Expense.findByIdAndDelete(req.params.expenseId);
  res.json({ msg: "Expense deleted" });
});


module.exports = router;
