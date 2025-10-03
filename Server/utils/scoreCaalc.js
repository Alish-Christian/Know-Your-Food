const Substance = require('../models/Substance');

// The "secret sauce" algorithm
const calculateHealthGrade = async (ingredients) => {
  // Base score starts at 100 (perfect)
  let score = 100;
  const flagged_substances = [];

  // Fetch all red-flag substances from our dictionary
  const redFlagSubstances = await Substance.find({});

  // Combine all substance names and their aliases into a searchable format
  const substanceMatchers = redFlagSubstances.map(sub => ({
    ...sub.toObject(),
    matchTerms: [sub.name.toLowerCase(), ...sub.aliases.map(a => a.toLowerCase())]
  }));

  // Create a single string of all ingredients for easier searching
  const ingredientsText = ingredients.join(', ').toLowerCase();

  for (const substance of substanceMatchers) {
    // Check if any of the substance's names or aliases are in the ingredients list
    if (substance.matchTerms.some(term => ingredientsText.includes(term))) {
      score -= substance.penalty_points;
      flagged_substances.push({
        name: substance.name,
        impact: substance.impact_level,
      });
    }
  }

  // Ensure score doesn't go below 0
  score = Math.max(0, score);

  // Convert final score to a letter grade
  let health_grade;
  if (score >= 90) health_grade = 'A';
  else if (score >= 75) health_grade = 'B';
  else if (score >= 60) health_grade = 'C';
  else if (score >= 40) health_grade = 'D';
  else health_grade = 'E';

  return { health_grade, flagged_substances, final_score: score };
};

module.exports = { calculateHealthGrade };