import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  CHENXI_ORG,
  COMMUNITY_MOMENTS,
  COMMUNITY_PHOTOS,
  CONTACT_TOPICS,
  ELDERLY_CANTEEN_STORY,
  HERO_METRICS,
  NAV_ITEMS,
  PROJECT_METRICS,
  PROJECT_SERVICES,
  REGISTRY_ROWS,
  REGISTRATION_CERTIFICATE,
  SERVICE_DOMAINS,
  WARM_SUNLIGHT_PROJECT,
  WEBSITE_HERO_MEDIA,
  buildAmapSearchHref,
  buildSmsHref,
  buildTelHref,
  formatPhoneDisplay,
} from "./website-data";

function expectWebpAsset(src: string, maxBytes: number) {
  const diskPath = path.join(process.cwd(), "public", src.replace(/^\//, ""));
  expect(existsSync(diskPath)).toBe(true);

  const buffer = readFileSync(diskPath);
  expect(buffer.subarray(0, 4).toString("ascii")).toBe("RIFF");
  expect(buffer.subarray(8, 12).toString("ascii")).toBe("WEBP");
  expect(statSync(diskPath).size).toBeLessThan(maxBytes);
}

describe("website-data", () => {
  it("contains accurate organization identity and contact details", () => {
    expect(CHENXI_ORG.fullName).toBe("昆明市官渡区晨希公益服务中心");
    expect(CHENXI_ORG.creditCode).toBe("52530111MJT441289A");
    expect(CHENXI_ORG.legalRepresentative).toBe("武志国");
    expect(CHENXI_ORG.establishedDate).toBe("2024年5月8日");
    expect(CHENXI_ORG.registeredCapital).toBe("3万元");
    expect(CHENXI_ORG.registeredAddress).toBe("云南省昆明市官渡区广福路银海幸福广场A座10楼");
    expect(CHENXI_ORG.registrationAuthorityShort).toBe("官渡区民政局");
    expect(CHENXI_ORG.validUntil).toBe("2028年5月7日");
    expect(CHENXI_ORG.phoneRaw).toBe("17844566683");
  });

  it("records the March 2025 elderly canteen action cleanly without disclaimer noise", () => {
    expect(ELDERLY_CANTEEN_STORY.dateLabel).toBe("2025年3月");
    expect(ELDERLY_CANTEEN_STORY.publishedDate).toBe("2025年3月13日");
    expect(ELDERLY_CANTEEN_STORY.sourceName).toBe("官渡区人民政府官网");
    expect(ELDERLY_CANTEEN_STORY.beneficiaries.map((site) => site.name)).toEqual([
      "双龙桥社区老年幸福食堂",
      "佴家湾社区老年幸福食堂",
    ]);
    expect(ELDERLY_CANTEEN_STORY.leaderStatement.speaker).toBe("武志国");
    expect(ELDERLY_CANTEEN_STORY.leaderStatement.quote).toContain("老年助餐公益事业");
  });

  it("covers all four statutory charity domains in pure-text editorial form with elderly care as primary focus", () => {
    const titles = SERVICE_DOMAINS.map((domain) => domain.title);
    expect(titles).toEqual(["扶老", "济困", "救孤", "助残"]);

    const focused = SERVICE_DOMAINS.filter((domain) => domain.isPrimaryFocus);
    expect(focused).toHaveLength(1);
    expect(focused[0]?.id).toBe("fulao");
    expect(SERVICE_DOMAINS.every((domain) => domain.motto.length > 0)).toBe(true);
  });

  it("provides clean navigation, factual keynote hero metrics, and an existing hero illustration asset", () => {
    expect(NAV_ITEMS.map((item) => item.label)).toEqual(["行动", "足迹", "领域", "档案", "联系"]);
    expect(HERO_METRICS).toHaveLength(3);
    expect(HERO_METRICS[0]?.value).toBe("2024.05");

    expect(WEBSITE_HERO_MEDIA.src).toBe("/images/chenxi-canteen-hero.webp");
    expect(WEBSITE_HERO_MEDIA.width).toBe(1024);
    expect(WEBSITE_HERO_MEDIA.height).toBe(576);
    expect(WEBSITE_HERO_MEDIA.alt).toContain("幸福食堂");
    expect(WEBSITE_HERO_MEDIA.caption.length).toBeGreaterThan(0);
    expect(WEBSITE_HERO_MEDIA.blurDataURL.startsWith("data:image/webp;base64,")).toBe(true);

    const diskPath = path.join(process.cwd(), "public", WEBSITE_HERO_MEDIA.src.replace(/^\//, ""));
    expect(existsSync(diskPath)).toBe(true);
  });

  it("publishes the planned warm-sunlight project with verifiable scale and service targets", () => {
    expect(WARM_SUNLIGHT_PROJECT.name).toBe("彩云拾光·暖阳社区");
    expect(WARM_SUNLIGHT_PROJECT.period).toBe("2027年1月 — 2027年12月");
    expect(WARM_SUNLIGHT_PROJECT.serviceArea).toContain("10个社区");
    expect(WARM_SUNLIGHT_PROJECT.fundraisingGoal).toBe("1,600,000 元");
    expect(WARM_SUNLIGHT_PROJECT.directServiceShare).toBe("90.50%");
    expect(WARM_SUNLIGHT_PROJECT.foundation).toContain("2026年7月");
    expect(WARM_SUNLIGHT_PROJECT.foundation).toContain("20万元执行款");

    expect(PROJECT_METRICS).toHaveLength(4);
    expect(PROJECT_METRICS[1]?.value).toBe("300 份");
    expect(PROJECT_SERVICES.map((service) => service.title)).toEqual([
      "暖阳敲门",
      "暖阳康护",
      "暖阳学堂",
      "暖阳节庆",
    ]);
  });

  it("includes eight real community photos as compressed, lazy-loadable WebP assets", () => {
    expect(COMMUNITY_PHOTOS).toHaveLength(8);
    expect(new Set(COMMUNITY_PHOTOS.map((photo) => photo.src)).size).toBe(8);

    let totalBytes = 0;
    for (const photo of COMMUNITY_PHOTOS) {
      const diskPath = path.join(process.cwd(), "public", photo.src.replace(/^\//, ""));
      expectWebpAsset(photo.src, 320 * 1024);
      totalBytes += statSync(diskPath).size;
      expect(photo.alt.length).toBeGreaterThan(10);
      expect(photo.caption.length).toBeGreaterThan(4);
      if (photo.orientation === "portrait") {
        expect(photo.height).toBeGreaterThan(photo.width);
      } else {
        expect(photo.width).toBeGreaterThanOrEqual(photo.height);
      }
    }

    expect(totalBytes).toBeLessThan(1_350 * 1024);
  });

  it("adds three close-up community moments for the photo-led narrative", () => {
    expect(COMMUNITY_MOMENTS).toHaveLength(3);
    expect(COMMUNITY_MOMENTS.map((moment) => moment.id)).toEqual([
      "home-visit",
      "mooncake",
      "supplies",
    ]);

    let totalBytes = 0;
    for (const moment of COMMUNITY_MOMENTS) {
      expectWebpAsset(moment.src, 220 * 1024);
      totalBytes += statSync(
        path.join(process.cwd(), "public", moment.src.replace(/^\//, "")),
      ).size;
      expect(moment.title.length).toBeGreaterThan(8);
      expect(moment.body.length).toBeGreaterThan(20);
    }

    expect(totalBytes).toBeLessThan(480 * 1024);
  });

  it("provides a compact registration certificate image for the archival section", () => {
    expect(REGISTRATION_CERTIFICATE.title).toBe("民办非企业单位登记证书");
    expect(REGISTRATION_CERTIFICATE.issuer).toBe(CHENXI_ORG.registrationAuthority);
    expect(REGISTRATION_CERTIFICATE.width).toBeGreaterThan(REGISTRATION_CERTIFICATE.height);
    expectWebpAsset(REGISTRATION_CERTIFICATE.src, 260 * 1024);
  });

  it("includes all nine institutional registry rows for the 3x3 spec grid", () => {
    const keys = REGISTRY_ROWS.map((row) => row.key);
    expect(keys).toHaveLength(9);
    expect(keys).toEqual(
      expect.arrayContaining([
        "fullName",
        "creditCode",
        "legalRepresentative",
        "establishedDate",
        "registeredCapital",
        "registrationAuthority",
        "status",
        "businessScope",
        "registeredAddress",
      ]),
    );
  });

  it("formats phone, tel, sms, and map contact helpers correctly", () => {
    expect(formatPhoneDisplay("17844566683")).toBe("178 4456 6683");
    expect(buildTelHref("178 4456 6683")).toBe("tel:17844566683");
    expect(buildSmsHref("17844566683")).toBe("sms:17844566683");
    expect(buildSmsHref("17844566683", CONTACT_TOPICS[0].smsDraft)).toContain(
      "sms:17844566683?body=",
    );
    expect(buildAmapSearchHref(CHENXI_ORG.registeredAddress)).toBe(
      `https://uri.amap.com/search?keyword=${encodeURIComponent(CHENXI_ORG.registeredAddress)}`,
    );
  });
});
