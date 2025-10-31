const mongoose = require('mongoose');
const Experience = require('./dist/models/experience.model').default;
const mongo = process.env.MONGODB_URI || 'mongodb://localhost:27017/bookit';

async function seed() {
  await mongoose.connect(mongo);
  const cnt = await Experience.countDocuments();
  if (cnt === 0) {
    await Experience.create([
      { title: 'Skydiving Adventure', description: 'Experience the thrill of skydiving with a certified instructor.' },
      { title: 'Cooking with a Chef', description: 'Learn to cook delicious local dishes with a professional chef.' },
      { title: 'Desert Safari', description: 'Explore the desert with guided dune bashing and cultural shows.' },
      { title: 'Scuba Diving', description: 'Discover underwater life with a guided scuba session.' }
    ]);
    console.log('Seeded experiences');
  } else {
    console.log('Seed already present');
  }
  process.exit(0);
}

seed().catch(e => { console.error(e); process.exit(1); });

