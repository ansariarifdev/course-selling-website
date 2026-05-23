import "dotenv/config";
import { hash } from "bcryptjs";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

import { getDatabaseUrl } from "../lib/database-url";

const pool = new pg.Pool({ connectionString: getDatabaseUrl() });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  const password = await hash("password123", 12);

  await prisma.purchase.deleteMany();
  await prisma.course.deleteMany();
  await prisma.user.deleteMany();

  const normalUser = await prisma.user.create({
    data: {
      email: "normal@example.com",
      name: "Normal User",
      hashedPassword: password,
      role: "NORMAL",
    },
  });

  const creator = await prisma.user.create({
    data: {
      email: "creator@example.com",
      name: "Course Creator",
      hashedPassword: password,
      role: "CREATOR",
    },
  });

  const courses = [
    {
      title: "Full-Stack Next.js Mastery",
      description:
        "Build production-ready apps with App Router, Server Components, and Prisma. From auth to deployment.",
      price: 9900,
    },
    {
      title: "TypeScript Deep Dive",
      description:
        "Generics, utility types, type guards, and advanced patterns for large codebases.",
      price: 7900,
    },
    {
      title: "UI Animation with Framer Motion",
      description:
        "Create delightful micro-interactions, page transitions, and scroll-driven animations.",
      price: 6900,
    },
    {
      title: "PostgreSQL for Developers",
      description:
        "Schema design, indexing, queries, and ORM integration with real-world examples.",
      price: 8900,
    },
    {
      title: "Tailwind CSS Design Systems",
      description:
        "Custom palettes, responsive layouts, and component patterns beyond the defaults.",
      price: 5900,
    },
  ];

  for (const course of courses) {
    await prisma.course.create({
      data: { ...course, ownerId: creator.id },
    });
  }

  console.log("Seed complete:");
  console.log("  normal@example.com / password123 (NORMAL)");
  console.log("  creator@example.com / password123 (CREATOR)");
  console.log(`  ${courses.length} courses created`);
  console.log(`  Normal user id: ${normalUser.id}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
