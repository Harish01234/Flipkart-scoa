import { prisma } from "@/lib/prisma";
import { users } from "./user";

async function seedUsers() {
  console.log("🌱 Seeding users...");

  await prisma.user.createMany({
    data: users,
    skipDuplicates: true,
  });

  console.log(`✅ Successfully seeded ${users.length} users`);
}

async function main() {
  await seedUsers();
}

main()
  .catch((error) => {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });