//temporarily added 
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Substance = require('./models/Substance');

connectDB();

const substances = [
  { name: 'Aspartame', aliases: ['E951'], impact_level: 'High', penalty_points: 25 },
  { name: 'Monosodium Glutamate', aliases: ['MSG', 'E621'], impact_level: 'High', penalty_points: 20 },
  { name: 'High-Fructose Corn Syrup', aliases: ['HFCS'], impact_level: 'High', penalty_points: 20 },
  { name: 'Trans Fat', aliases: ['Partially Hydrogenated Oil'], impact_level: 'High', penalty_points: 30 },
  { name: 'Sodium Benzoate', aliases: ['E211'], impact_level: 'Medium', penalty_points: 15 },
  { name: 'Artificial Food Coloring Red 40', aliases: ['Allura Red', 'E129'], impact_level: 'Medium', penalty_points: 15 },
  { name: 'Sucralose', aliases: ['E955'], impact_level: 'Medium', penalty_points: 10 },
  { name: 'Potassium Sorbate', aliases: ['E202'], impact_level: 'Low', penalty_points: 5 },
  // ... Add 30-40 more common substances here
];

const importData = async () => {
  try {
    await Substance.deleteMany();
    await Substance.insertMany(substances);
    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

importData();