import { prisma } from "./lib/prisma.js";

async function main() {
  await prisma.patient.upsert({
    where: { email: "patient@example.com" },
    update: {},
    create: {
      name: "Arun Kumar",
      email: "patient@example.com",
      phone: "9876543210",
    },
  });

  await prisma.doctor.upsert({
    where: { email: "doctor@example.com" },
    update: {},
    create: {
      name: "Dr. Priya",
      specialty: "Cardiology",
      email: "doctor@example.com",
    },
  });

  console.log("Seed data created successfully.");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });