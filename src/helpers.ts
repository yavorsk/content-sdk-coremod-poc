import * as fs from "fs";
import * as path from "path";
import { execSync } from "child_process";

export function createFile(
  dirPath: string,
  filename: string,
  contents: string
): boolean {
  try {
    const fullPath = path.join(dirPath, filename);
    // Only create the directory if it doesn't exist
    console.log(dirPath);
    console.log(fullPath);
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
    }
    fs.writeFileSync(fullPath, contents, { encoding: "utf8" });
    return true;
  } catch (error) {
    console.error(`Failed to create file ${filename} in ${dirPath}:`, error);
    return false;
  }
}

export function runLintAndFix(projectPath: string): void {
  const absolutePath = path.resolve(projectPath);
  console.log("Running linter fix...");
  try {
    execSync("npm run lint -- --fix", {
      cwd: absolutePath,
      stdio: "inherit",
      timeout: 30000, // 30 second timeout
    });
    console.log("Linting completed");
  } catch (error) {
    console.log("Linting failed or no lint script found - continuing...");
    console.log(
      "Error:",
      error instanceof Error ? error.message : String(error)
    );
  }
}
