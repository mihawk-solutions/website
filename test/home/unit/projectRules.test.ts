// @vitest-environment node
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();
const SOURCE_DIRS = ["app", "components", "config", "features", "hooks", "lib", "messages", "services", "Types"];
const MAX_LINES = 150;
const HEX_COLOR = /#[0-9a-fA-F]{3,8}\b/;
/** Metadata (`viewport.themeColor`) needs a literal; it is isolated in this one file. */
const HEX_ALLOWED = new Set(["config/brand.ts"]);

function walk(dir: string): string[] {
  try {
    return readdirSync(dir).flatMap((name) => {
      const full = path.join(dir, name);
      return statSync(full).isDirectory() ? walk(full) : [full];
    });
  } catch {
    return [];
  }
}

const rel = (file: string) => path.relative(ROOT, file).split(path.sep).join("/");
const sourceFiles = SOURCE_DIRS.flatMap((dir) => walk(path.join(ROOT, dir))).filter((file) =>
  /\.(ts|tsx|css|json)$/.test(file),
);
const codeFiles = sourceFiles.filter((file) => /\.(ts|tsx)$/.test(file));

describe("project rules (home module)", () => {
  it("finds the source files it is meant to guard", () => {
    expect(codeFiles.length).toBeGreaterThan(60);
  });

  it(`keeps every source file at or under ${MAX_LINES} lines`, () => {
    const tooLong = sourceFiles
      .map((file) => [rel(file), readFileSync(file, "utf8").split("\n").length] as const)
      .filter(([, lines]) => lines > MAX_LINES);
    expect(tooLong).toEqual([]);
  });

  it("uses no raw hex colors outside the CSS tokens", () => {
    const offenders = codeFiles
      .filter((file) => !HEX_ALLOWED.has(rel(file)))
      .filter((file) => HEX_COLOR.test(readFileSync(file, "utf8")))
      .map(rel);
    expect(offenders).toEqual([]);
  });

  it("uses no arbitrary Tailwind color values", () => {
    const arbitraryColor = /(?:bg|text|border|fill|stroke|from|to|via|outline|ring|shadow)-\[(?:#|rgb|hsl|oklch)/;
    const offenders = codeFiles.filter((file) => arbitraryColor.test(readFileSync(file, "utf8"))).map(rel);
    expect(offenders).toEqual([]);
  });

  it("uses the locale-aware navigation helpers (@/services/i18n), never next/link or next/navigation", () => {
    const offenders = codeFiles
      .filter((file) => /^(features|components|lib)\//.test(rel(file)))
      .filter((file) => /from "next\/(link|navigation)"/.test(readFileSync(file, "utf8")))
      .map(rel);
    expect(offenders).toEqual([]);
  });

  it("uses logical (right-to-left safe) utilities instead of left/right ones", () => {
    const physical = /(?<![\w-])(?:-?(?:ml|mr|pl|pr|left|right)-(?:\d|\[|px|auto)|text-left|text-right)(?![\w-])/;
    const offenders = codeFiles
      .filter((file) => /^(features|components)\//.test(rel(file)))
      .filter((file) => physical.test(readFileSync(file, "utf8")))
      .map(rel);
    expect(offenders).toEqual([]);
  });

  it("keeps the Resend key and the server-only mail code out of client-side code", () => {
    const serverFiles = (file: string) => rel(file).startsWith("features/home/server/") || rel(file) === "app/api/contact/route.ts";
    const secrets = /from "resend"|RESEND_API_KEY|NEXT_PUBLIC_[A-Z_]*(?:RESEND|CONTACT_TO|CONTACT_FROM)/;
    const importsServer = /features\/home\/server|from "\.\.\/(?:\.\.\/)*server\//;

    const leaking = codeFiles.filter((file) => !serverFiles(file)).filter((file) => {
      const source = readFileSync(file, "utf8");
      return secrets.test(source) || importsServer.test(source);
    });

    expect(leaking.map(rel)).toEqual([]);
  });

  it("applies the locale routing in the Next.js 16 proxy", () => {
    const proxy = readFileSync(path.join(ROOT, "proxy.ts"), "utf8");
    expect(proxy).toContain("createMiddleware(routing)");
    expect(proxy).toMatch(/export const config/);
  });

  it("uses Motion's small `m` components (LazyMotion), never the full `motion` component", () => {
    const fullMotion = /import\s*\{[^}]*\bmotion\b[^}]*\}\s*from\s*"(?:motion\/react|framer-motion)"/;
    const offenders = codeFiles.filter((file) => fullMotion.test(readFileSync(file, "utf8"))).map(rel);
    expect(offenders).toEqual([]);
  });

  it("keeps tests out of the source folders", () => {
    const colocated = sourceFiles.map(rel).filter((file) => /\.(test|spec)\.(ts|tsx)$/.test(file));
    expect(colocated).toEqual([]);
  });

  it("keeps API types in Types/modules/api.ts", () => {
    const apiFile = readFileSync(path.join(ROOT, "features/home/api.ts"), "utf8");
    expect(apiFile).not.toMatch(/\b(interface|type)\s+\w+/);
    expect(apiFile).toMatch(/from "@\/Types"/);
  });
});
