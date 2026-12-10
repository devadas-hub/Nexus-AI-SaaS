import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Sample data arrays - no external dependencies needed
const firstNames = [
  "Alice", "Bob", "Carol", "David", "Emma", "Frank", "Grace", "Henry",
  "Ivy", "Jack", "Kara", "Leo", "Mia", "Nathan", "Olivia", "Peter"
];
const lastNames = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis",
  "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas"
];
const companyNames = [
  "NovaTech", "AetherAI", "Lumina", "Strato", "Zephyr", "Orbit", "Vector", "Quantum",
  "Prism", "Celest", "Nova", "Orion", "Endeavor", "Momentum", "Radar", "Pulse"
];
const projectNames = [
  "Alpha", "Beta", "Gamma", "Delta", "Epoch", "Nexus", "Vector", "Orion",
  "Helios", "Phoenix", "Summit", "Apex", "Core", "Origin", "Flux", "Vertex"
];
const prompts = [
  "Generate a responsive landing page with modern UI",
  "Create a Python function for data validation",
  "Design a color palette for a fintech app",
  "Write a marketing email campaign",
  "Create a CSS animation for a button",
  "Generate a database schema for a blog",
  "Design a user onboarding flow",
  "Write a product description for a SaaS product"
];

function randomArrayElement<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

async function main() {
  console.log("🌱 Seeding database...");

  // 1. Create 5 sample users
  const userCount = 5;
  const users: any[] = [];
  for (let i = 0; i < userCount; i++) {
    const user = await prisma.user.create({
      data: {
        name: `${randomArrayElement(firstNames)} ${randomArrayElement(lastNames)}`,
        email: `user${i + 1}@nexus-ai-saas.com`,
        password: "password123",
      },
    });
    users.push(user);
  }
  console.log(`✅ Created ${users.length} users`);

  // 2. Create 50 projects distributed across users
  const projectCount = 50;
  const statuses = ["PENDING", "IN_PROGRESS", "COMPLETED", "ARCHIVED"] as const;
  const projects: any[] = [];

  for (let i = 0; i < projectCount; i++) {
    const owner = users[Math.floor(Math.random() * users.length)];
    const status = randomArrayElement(statuses);
    const project = await prisma.project.create({
      data: {
        name: `${randomArrayElement(projectNames)} Platform`,
        description: `The ${randomArrayElement(projectNames)} platform enables AI-powered workflow automation`,
        status: status,
        ownerId: owner.id,
      },
    });
    projects.push(project);
  }
  console.log(`✅ Created ${projects.length} projects`);

  // 3. Create 200 AI generations distributed across projects and users
  const generationCount = 200;

  for (let i = 0; i < generationCount; i++) {
    const project = projects[Math.floor(Math.random() * projects.length)];
    const user = users[Math.floor(Math.random() * users.length)];
    const prompt = randomArrayElement(prompts);
    const generationIndex = i % prompts.length;

    await prisma.aIGeneration.create({
      data: {
        prompt: prompt,
        result: `AI generation result ${i + 1}: ${prompt}`,
        projectId: project.id,
        userId: user.id,
      },
    });
  }
  console.log(`✅ Created ${generationCount} AI generations`);

  console.log("🌱 Database seeding complete!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });