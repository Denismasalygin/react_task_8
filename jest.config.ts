import type { Config } from "jest";
import nextJest from "next/jest.js";

const createJestConfig = nextJest({
  dir: "./",
});

const config: Config = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  testMatch: [
    "<rootDir>/src/features/auth/**/*.test.ts",
    "<rootDir>/src/features/auth/**/*.test.tsx",
    "<rootDir>/src/shared/lib/validation/auth.test.ts",
  ],
  testPathIgnorePatterns: ["/node_modules/", "<rootDir>/e2e/"],
};

export default createJestConfig(config);
