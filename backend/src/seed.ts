import Experience from "./models/experience.model";

const samples = [
  {
    title: "Skydiving Adventure",
    description: "Experience the thrill of skydiving with a certified instructor."
  },
  {
    title: "Cooking with a Chef",
    description: "Learn to cook delicious local dishes with a professional chef."
  },
  {
    title: "Desert Safari",
    description: "Explore the desert with guided dune bashing and cultural shows."
  },
  {
    title: "Scuba Diving",
    description: "Discover underwater life with a guided scuba session."
  }
];

export default async function seed() {
  const cnt = await Experience.countDocuments();
  if (cnt === 0) {
    await Experience.create(samples);
    console.log('Seeded experiences');
  } else {
    console.log('Seed already present');
  }
}

