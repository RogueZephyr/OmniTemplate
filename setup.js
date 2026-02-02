#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const readline = require("readline");
const crypto = require("crypto");
const { execSync } = require("child_process");
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const projectRoot = __dirname;
const envPath = path.join(projectRoot, ".env");
const envExamplePath = path.join(projectRoot, ".env.example");

function ensureEnvFile() {
  if (!fs.existsSync(envPath)) {
    if (fs.existsSync(envExamplePath)) {
      fs.copyFileSync(envExamplePath, envPath);
      console.log("Created .env from .env.example");
    } else {
      fs.writeFileSync(envPath, "", "utf8");
      console.log("Created empty .env file");
    }
  }
}

function readEnvLines() {
  if (!fs.existsSync(envPath)) return [];
  return fs.readFileSync(envPath, "utf8").split(/\r?\n/);
}

function writeEnvLines(lines) {
  fs.writeFileSync(envPath, lines.join("\n"), "utf8");
}

function upsertEnvVar(lines, key, value) {
  const idx = lines.findIndex((line) => line.startsWith(`${key}=`));
  if (idx === -1) {
    lines.push(`${key}=${value}`);
  } else {
    lines[idx] = `${key}=${value}`;
  }
}

function loadEnvFromFile() {
  if (!fs.existsSync(envPath)) return;

  const lines = readEnvLines();
  for (const line of lines) {
    if (!line || line.trim().startsWith("#")) continue;
    const [key, ...rest] = line.split("=");
    if (!key) continue;
    const value = rest.join("=");
    if (value && process.env[key] === undefined) {
      process.env[key] = value.replace(/^"|"$/g, "");
    }
  }
}

function isPlaceholderDbUrl(value) {
  if (!value) return true;
  return /USER:PASSWORD|HOST:5432|DB_NAME/.test(value);
}

async function prompt(question) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const answer = await new Promise((resolve) => {
    rl.question(question, (ans) => resolve(ans.trim()));
  });

  rl.close();
  return answer;
}

async function configureEnv() {
  ensureEnvFile();
  loadEnvFromFile();
  const lines = readEnvLines();

  const nextAuthUrlLine = lines.find((line) => line.startsWith("NEXTAUTH_URL="));
  const nextAuthUrlValue = nextAuthUrlLine
    ? nextAuthUrlLine.split("=").slice(1).join("=")
    : "http://localhost:3000";
  const authUrlLine = lines.find((line) => line.startsWith("AUTH_URL="));
  const authUrlValue = authUrlLine ? authUrlLine.split("=").slice(1).join("=") : "";
  if (!authUrlLine || !authUrlValue) {
    upsertEnvVar(lines, "AUTH_URL", nextAuthUrlValue || "http://localhost:3000");
  }

  // AUTH_SECRET
  const secretLine = lines.find((line) => line.startsWith("AUTH_SECRET="));
  const secretValue = secretLine ? secretLine.split("=").slice(1).join("=") : "";
  if (!secretLine || !secretValue) {
    const secret = crypto.randomBytes(32).toString("hex");
    upsertEnvVar(lines, "AUTH_SECRET", secret);
    console.log("Generated AUTH_SECRET");
  }

  // DATABASE_URL
  const dbLine = lines.find((line) => line.startsWith("DATABASE_URL="));
  const dbValue = dbLine ? dbLine.split("=").slice(1).join("=") : "";

  if (!dbLine || isPlaceholderDbUrl(dbValue)) {
    const dbUrl = await prompt("Enter your PostgreSQL connection string (DATABASE_URL): ");
    if (dbUrl) {
      upsertEnvVar(lines, "DATABASE_URL", dbUrl);
      upsertEnvVar(lines, "DIRECT_DATABASE_URL", dbUrl);
    }
  }

  writeEnvLines(lines);
  loadEnvFromFile();
}

function runPrismaCommands() {
  try {
    console.log("Running: npx prisma generate");
    execSync("npx prisma generate", { stdio: "inherit" });
  } catch (e) {
    console.warn("Failed to run prisma generate", e.message);
  }

  try {
    console.log("Running: npx prisma db push");
    execSync("npx prisma db push", { stdio: "inherit" });
  } catch (e) {
    console.warn("Failed to run prisma db push", e.message);
  }
}

async function seedAdminUser(prisma) {
  const email = await prompt("Admin email (default admin@example.com): ");
  const password = await prompt("Admin password (default admin123): ");

  const finalEmail = email || "admin@example.com";
  const finalPassword = password || "admin123";

  const hashed = await bcrypt.hash(finalPassword, 10);

  await prisma.user.upsert({
    where: { email: finalEmail },
    create: {
      email: finalEmail,
      password: hashed,
      role: "ADMIN",
      name: "Admin",
    },
    update: {
      password: hashed,
      role: "ADMIN",
    },
  });

  console.log(`Seeded admin user with email: ${finalEmail}`);
}

async function main() {
  let prisma;
  try {
    await configureEnv();
    runPrismaCommands();

    const shouldSeed = await prompt("Seed an admin user now? (y/N): ");
    if (shouldSeed.toLowerCase() === "y") {
      if (!process.env.DATABASE_URL || isPlaceholderDbUrl(process.env.DATABASE_URL)) {
        console.warn("DATABASE_URL is not configured. Skipping admin seed.");
        return;
      }

      prisma = new PrismaClient();
      await seedAdminUser(prisma);
    }
  } catch (err) {
    console.error("Setup failed:", err);
  } finally {
    if (prisma) {
      await prisma.$disconnect();
    }
  }
}

main();
