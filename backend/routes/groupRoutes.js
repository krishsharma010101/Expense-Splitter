const express = require("express");
const Group = require("../models/Group");
const User = require("../models/User");
const auth = require("../middleware/authMiddleware");
const Expense = require('../models/Expense');
const router = express.Router();

router.post("/",async (req, res) => {
  const { name } = req.body;

  const group = new Group({
    name,
    members: [
      { userId: req.userId, role: "admin" }
    ]
  });

  await group.save();
  res.status(201).json(group);
});

router.get("/", async (req, res) => {
  const groups = await Group.find({
    "members.userId": req.userId
  });

  res.json(groups);
});

router.post("/:groupId/add", async (req, res) => {
  const { userId } = req.body;
  const { groupId } = req.params;

  const group = await Group.findById(groupId);
  if (!group) {
    return res.status(404).json({ msg: "Group not found" });
  }

  const isAdmin = group.members.some(
    m => m.userId.toString() === req.userId && m.role === "admin"
  );

  if (!isAdmin) {
    return res.status(403).json({ msg: "Only admins can add members" });
  }

  const userExists = await User.findById(userId);
  if (!userExists) {
    return res.status(404).json({ msg: "User not found" });
  }

  const alreadyMember = group.members.some(
  m => m.userId.toString() === userId
);

if (alreadyMember) {
  return res.status(400).json({ msg: "User already in group" });
}


  group.members.push({ userId, role: "member" });
  await group.save();

  const updatedGroup = await group.populate("members.userId", "name email");

  res.json(updatedGroup.members);
});

router.post("/:groupId/promote", async (req, res) => {
  const { userId } = req.body;
  const { groupId } = req.params;

  const group = await Group.findById(groupId);
  if (!group) {
    return res.status(404).json({ msg: "Group not found" });
  }

   const isAdmin = group.members.some(
    m => m.userId.toString() === req.userId && m.role === "admin"
  );

  if (!isAdmin) {
    return res.status(403).json({ msg: "Only admins can promote members" });
  }

  const member = group.members.find(
    m => m.userId.toString() === userId
  );

  if (!member) {
    return res.status(404).json({ msg: "Member not found" });
  }

  member.role = "admin";
  await group.save();

  const updatedGroup = await group.populate("members.userId", "name email");

res.json(updatedGroup.members);
});

router.get("/:groupId/members",async (req, res) => {
  const group = await Group.findById(req.params.groupId)
    .populate("members.userId", "name email");

  if (!group) {
    return res.status(404).json({ msg: "Group not found" });
  }

  res.json(group.members);
});

router.delete("/:groupId", async (req, res) => {
  const { groupId } = req.params;

  const group = await Group.findById(groupId);
  if (!group) {
    return res.status(404).json({ msg: "Group not found" });
  }


  const isAdmin = group.members.some(
    m => m.userId.toString() === req.userId && m.role === "admin"
  );

  if (!isAdmin) {
    return res.status(403).json({ msg: "Only admins can delete group" });
  }
  await Expense.deleteMany({ groupId });
  await Group.findByIdAndDelete(groupId);
 
  res.json({ msg: "Group deleted successfully" });
});


module.exports = router;