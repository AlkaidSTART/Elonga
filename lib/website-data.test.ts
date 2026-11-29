import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  CHENXI_ORG,
  CONTACT_TOPICS,
  ELDERLY_CANTEEN_STORY,
  HERO_METRICS,
  NAV_ITEMS,
  REGISTRY_ROWS,
  SERVICE_DOMAINS,
  WEBSITE_HERO_MEDIA,
  buildAmapSearchHref,
  buildSmsHref,
  buildTelHref,
  formatPhoneDisplay,
} from "./website-data";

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
    expect(NAV_ITEMS.map((item) => item.label)).toEqual(["行动", "领域", "档案", "联系"]);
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
