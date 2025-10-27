import { University } from "../models/university.model.js";
import { calculateMatch } from "../utils/scoring.js";

export const getMatches = async (req, res) => {
  try {
    const { gmat, gpa, exp, program } = req.body;
    if (!gmat || !gpa || !program)
      return res.status(400).json({ error: "Missing required fields" });

    const universities = await University.find();
    const results = universities.map((uni) => ({
      ...uni._doc,
      admission_probability: calculateMatch({ gmat, gpa, exp, program }, uni),
    }));

    results.sort((a, b) => b.admission_probability - a.admission_probability);
    res.json({ count: results.length, universities: results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
