import express from "express";
import Issue from "../models/Issue.js";

const router = express.Router();

// Get all issues
router.get("/", async (req, res) => {
  const issues = await Issue.find();
  res.json(issues);
});

// Create new issue
router.post("/", async (req, res) => {
  const issue = new Issue(req.body);
  await issue.save();
  res.json(issue);
});

// Update issue (status change)
router.put("/:id", async (req, res) => {
  const issue = await Issue.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(issue);
});

// Delete issue
router.delete("/:id", async (req, res) => {
  await Issue.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

export default router;
