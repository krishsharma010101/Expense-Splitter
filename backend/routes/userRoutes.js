const express = require("express");
const router = express.Router();
const User = require("../models/User");


router.get("/search",  async (req, res) => {
  try {
    const query = req.query.q;

    if (!query) {
      return res.json([]);
    }

    const users = await User.find({
      name: { $regex: query, $options: "i" }
    }).select("_id name");

    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
