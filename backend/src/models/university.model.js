import mongoose from "mongoose";

const universitySchema = new mongoose.Schema({
  name: String,
  country: String,
  program_type: String,
  avg_gmat: Number,
  avg_gpa: Number,
});

export const University = mongoose.model("University", universitySchema);
