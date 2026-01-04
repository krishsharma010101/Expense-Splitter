const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const auth = require("./middleware/authMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/expenses",auth, require("./routes/expenseRoutes"));
app.use("/api/groups", auth, require("./routes/groupRoutes"));
app.use("/api/users", auth, require("./routes/userRoutes"));
app.use("/api/insights", auth, require("./routes/insightsRoutes"));


app.listen(5000, () => {
  console.log("Server running on port 5000");
});
