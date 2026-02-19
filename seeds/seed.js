const fs = require("fs-extra");

async function seed() {
  const sampleData = [
    { id: 1, name: "Seed User 1", updatedAt: new Date().toISOString() },
    { id: 2, name: "Seed User 2", updatedAt: new Date().toISOString() }
  ];
  await fs.writeJson("./data/data.json", sampleData, { spaces: 2 });
  console.log("Data seeded successfully.");
}

seed();
