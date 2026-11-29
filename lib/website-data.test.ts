import { describe, expect, it } from "vitest";
import {
  CHENXI_ORGANIZATION,
  DISAMBIGUATION_NOTICE,
  FEATURED_PUBLIC_ACTION,
  REGISTRY_FIELDS,
  SERVICE_DOMAINS,
  buildTelHref,
  formatPhoneDisplay,
} from "./website-data";

describe("website-data", () => {
  it("contains verified organization identity and contact details", () => {
    expect(CHENXI_ORGANIZATION.fullName).toBe("昆明市官渡区晨希公益服务中心");
    expect(CHENXI_ORGANIZATION.creditCode).toBe("52530111MJT441289A");
    expect(CHENXI_ORGANIZATION.legalRepresentative).toBe("武志国");
    expect(CHENXI_ORGANIZATION.establishedDate).toBe("2024年5月8日");
    expect(CHENXI_ORGANIZATION.registeredCapital).toBe("3万元");
    expect(CHENXI_ORGANIZATION.registeredAddress).toBe(
      "云南省昆明市官渡区广福路银海幸福广场A座10楼",
    );
    expect(CHENXI_ORGANIZATION.registrationAuthority).toBe("官渡区民政局");
    expect(CHENXI_ORGANIZATION.validUntil).toBe("2028年5月7日");
    expect(CHENXI_ORGANIZATION.phoneRaw).toBe("17844566683");
  });

  it("records the verified March 2025 elderly canteen action accurately", () => {
    expect(FEATURED_PUBLIC_ACTION.dateLabel).toBe("2025年3月");
    expect(FEATURED_PUBLIC_ACTION.publishedDate).toBe("2025年3月13日");
    expect(FEATURED_PUBLIC_ACTION.sourceName).toBe("官渡区人民政府官网");
    expect(FEATURED_PUBLIC_ACTION.beneficiaries.map((site) => site.name)).toEqual([
      "双龙桥社区老年幸福食堂",
      "佴家湾社区老年幸福食堂",
    ]);
    expect(FEATURED_PUBLIC_ACTION.leaderQuote.speaker).toBe("武志国");
    expect(FEATURED_PUBLIC_ACTION.leaderQuote.quote).toContain("老年助餐公益事业");
  });

  it("covers all four statutory charity domains and highlights elderly care focus", () => {
    const titles = SERVICE_DOMAINS.map((domain) => domain.title);
    expect(titles).toEqual(expect.arrayContaining(["济困", "扶老", "救孤", "助残"]));
    expect(titles).toHaveLength(4);

    const focusedDomains = SERVICE_DOMAINS.filter((domain) => domain.isCurrentFocus);
    expect(focusedDomains).toHaveLength(1);
    expect(focusedDomains[0]?.id).toBe("fulao");
  });

  it("exposes complete registry fields and disambiguation notice against similarly named organizations", () => {
    const registryKeys = REGISTRY_FIELDS.map((field) => field.key);
    expect(registryKeys).toEqual(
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

    expect(DISAMBIGUATION_NOTICE.body).toContain("52530111MJT441289A");
    expect(DISAMBIGUATION_NOTICE.unrelatedExamples).toEqual(
      expect.arrayContaining(["晨希爱心公益协会（山西中阳）", "晨希公益服务中心（湖南长沙）"]),
    );
  });

  it("formats phone display and tel URI cleanly", () => {
    expect(formatPhoneDisplay("17844566683")).toBe("178 4456 6683");
    expect(formatPhoneDisplay("0871-12345678")).toBe("0871-12345678");
    expect(buildTelHref("178 4456 6683")).toBe("tel:17844566683");
  });
});
