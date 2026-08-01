import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const workflowPath = path.join(process.cwd(), ".github", "workflows", "deploy-pages.yml");

describe("GitHub Pages release workflow", () => {
  it("builds and deploys the approved repository path from main", () => {
    expect(existsSync(workflowPath)).toBe(true);
    if (!existsSync(workflowPath)) return;

    const workflow = readFileSync(workflowPath, "utf8");
    expect(workflow).toContain("branches: [main]");
    expect(workflow).toContain(
      "PUBLISH_BASE_PATH: /Good-Attic-Roofing-Contractor-Services-Newark-NJ",
    );
    expect(workflow).toContain("npm run verify");
    expect(workflow).toContain("actions/deploy-pages@v5");
  });
});
