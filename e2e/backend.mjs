import { spawn, execFileSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { createRequire } from "node:module";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const backend = fileURLToPath(new URL("../backend/", import.meta.url));
const requireBackend = createRequire(join(backend, "package.json"));
const bcrypt = requireBackend("bcryptjs");
const directory = mkdtempSync(join(tmpdir(), "ref-git-e2e-"));
const database = join(directory, "test.db").replaceAll("\\", "/");
const env = {
  ...process.env,
  DATABASE_URL: `file:${database}`,
  JWT_SECRET: randomBytes(32).toString("hex"),
  NODE_ENV: "test",
  ENABLE_PASSWORD_RESET_URL: "true",
  NEXT_PUBLIC_APP_URL: "http://localhost:3000",
};

try {
  writeFileSync(database, "");
  const prismaCli = requireBackend.resolve("prisma/build/index.js");
  execFileSync(process.execPath, [prismaCli, "db", "push"], {
    cwd: backend,
    env,
    stdio: "inherit",
  });

  const { PrismaClient } = requireBackend("@prisma/client");
  const prisma = new PrismaClient({ datasourceUrl: env.DATABASE_URL });
  try {
    const password_hash = await bcrypt.hash("Employee123!", 4);
    await prisma.user.create({
      data: {
        id: "e2e-admin",
        email: "e2e-admin@example.test",
        password_hash,
        role: "Admin",
        profile: { create: { first_name: "Test", last_name: "Administrator" } },
      },
    });
    for (let index = 40; index <= 53; index++) {
      await prisma.user.create({
        data: {
          id: `e2e-employee-${index}`,
          email: `employee.0${index}@example.com`,
          password_hash,
          profile: { create: { first_name: `Employee ${index}`, last_name: "Tester" } },
        },
      });
    }
    await prisma.language.create({
      data: { id: "e2e-polish", iso2: "pl", name: "Polish", native_name: "Polski" },
    });
    await prisma.language.create({
      data: { id: "e2e-english", iso2: "en", name: "English", native_name: "English" },
    });
    await prisma.skillCategory.create({
      data: {
        name: "Programming",
        skills: {
          create: [
            { id: "e2e-js", name: "JavaScript" },
            { id: "e2e-css", name: "CSS" },
          ],
        },
      },
    });
  } finally {
    await prisma.$disconnect();
  }

  const server = spawn(process.execPath, [requireBackend.resolve("tsx/cli"), "src/index.ts"], {
    cwd: backend,
    env,
    stdio: "inherit",
  });
  const stop = () => server.kill();
  process.on("SIGTERM", stop);
  process.on("SIGINT", stop);
  process.exitCode = await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.once("exit", (code) => resolve(code ?? 0));
  });
} finally {
  rmSync(directory, { recursive: true, force: true });
}
