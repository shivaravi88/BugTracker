import mongoose from "mongoose";

const issueSchema = new mongoose.Schema({
  title: String,
  project: String,
  reporter: String,
  assignee: String,
  description: String,
  status: { type: String, default: "open" }
});

export default mongoose.model("Issue", issueSchema);
