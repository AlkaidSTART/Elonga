import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = process.cwd();

function isWebpBuffer(buf: Buffer): boolean {
  return (
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  );
}

function isPngBuffer(buf: Buffer): boolean {
  return buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
}

describe("optimized static image assets", () => {
  it("replaces legacy public PNG logo with a compact WebP brand asset", () => {
    const legacyPngPath = path.join(ROOT, "public", "elonga-logo.png");
    const webpLogoPath = path.join(ROOT, "public", "elonga-logo.webp");

    expect(existsSync(legacyPngPath)).toBe(false);
    expect(existsSync(webpLogoPath)).toBe(true);

    const buf = readFileSync(webpLogoPath);
    expect(isWebpBuffer(buf)).toBe(true);
    expect(statSync(webpLogoPath).size).toBeLessThan(12 * 1024);
  });

  it("keeps app/icon.png compressed for apple-touch-icon and favicon compatibility", () => {
    const iconPath = path.join(ROOT, "app", "icon.png");
    expect(existsSync(iconPath)).toBe(true);

    const buf = readFileSync(iconPath);
    expect(isPngBuffer(buf)).toBe(true);
    expect(statSync(iconPath).size).toBeLessThan(16 * 1024);
  });

  it("keeps hero WebP illustrations compressed within performance budgets", () => {
    const loginHeroPath = path.join(ROOT, "public", "images", "login-hero.webp");
    const canteenHeroPath = path.join(ROOT, "public", "images", "chenxi-canteen-hero.webp");

    expect(existsSync(loginHeroPath)).toBe(true);
    expect(existsSync(canteenHeroPath)).toBe(true);

    expect(isWebpBuffer(readFileSync(loginHeroPath))).toBe(true);
    expect(isWebpBuffer(readFileSync(canteenHeroPath))).toBe(true);

    expect(statSync(loginHeroPath).size).toBeLessThan(85 * 1024);
    expect(statSync(canteenHeroPath).size).toBeLessThan(50 * 1024);
  });
});
