import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/bugtracker", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.error("❌ MongoDB Connection Error:", err));

// Schema & Model
const issueSchema = new mongoose.Schema({
  title: String,
  project: String,
  reporter: String,
  status: String,
});

const Issue = mongoose.model("Issue", issueSchema);

// Routes
app.get("/api/issues", async (req, res) => {
  const issues = await Issue.find();
  res.json(issues);
});

app.post("/api/issues", async (req, res) => {
  try {
    const newIssue = new Issue(req.body);
    await newIssue.save();
    res.json(newIssue);
  } catch (error) {
    res.status(500).json({ error: "Failed to add issue" });
  }
});

app.put("/api/issues/:id/close", async (req, res) => {
  try {
    const issue = await Issue.findByIdAndUpdate(
      req.params.id,
      { status: "closed" },
      { new: true }
    );
    res.json(issue);
  } catch (error) {
    res.status(500).json({ error: "Failed to close issue" });
  }
});

app.listen(5000, () => console.log("🚀 Server running at http://localhost:5000"));
