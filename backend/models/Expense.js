const mongoose = require("mongoose");

const ExpenseSchema = new mongoose.Schema({
    amount: {
    type: Number,
    required: true
  },
paidBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User"
},
splitAmong: [
  {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
],
  category: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
    groupId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Group",
    required: true
  }
})


module.exports = mongoose.model("Expense", ExpenseSchema);