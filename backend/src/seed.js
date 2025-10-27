import { connectDB } from "./config/db.js";
import { University } from "./models/university.model.js";

const seedData = [
  { name: "Harvard Business School", country: "USA", program_type: "MBA", avg_gmat: 730, avg_gpa: 3.8 },
  { name: "Stanford GSB", country: "USA", program_type: "MBA", avg_gmat: 740, avg_gpa: 3.9 },
  { name: "INSEAD", country: "France", program_type: "MBA", avg_gmat: 710, avg_gpa: 3.7 },
  { name: "ISB Hyderabad", country: "India", program_type: "MBA", avg_gmat: 710, avg_gpa: 3.5 },
  { name: "London Business School", country: "UK", program_type: "MBA", avg_gmat: 720, avg_gpa: 3.6 }
];

(async () => {
  await connectDB();
  await University.deleteMany();
  await University.insertMany(seedData);
  console.log("✅ Universities seeded successfully!");
  process.exit();
})();
