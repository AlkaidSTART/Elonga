import { describe, expect, it } from "vitest";
import { generateLocalCopywriting } from "./copywriting-engine";

describe("generateLocalCopywriting", () => {
  it("returns one publication-ready charity manuscript without prompt scaffolding", () => {
    const result = generateLocalCopywriting({
      platform: "wechat",
      contentType: "activity",
      wordCount: "medium",
      topic: "乡村小学图书角共建计划",
      keywords: "乡村阅读, 公益助学",
      activityContext: {
        orgName: "微光公益服务中心",
        orgMission: "让每一个孩子都能读到适合自己的书",
        orgSignOff: "微光公益服务中心",
        activityId: "act-1",
        activityTitle: "春日图书角共建行动",
        activityDate: "2026年3月21日",
        activityLocation: "临溪县中心小学",
        participantCount: "42人",
        fundOrGoods: "图书1200册",
        highlights: "志愿者和孩子们一起完成了第一面阅读墙",
      },
    });

    expect(result.hook).toBe("");
    expect(result.cta).toBe("");
    expect(result.body).toContain("2026年3月21日，微光公益服务中心在临溪县中心小学");
    expect(result.body).toContain("42人");
    expect(result.body).toContain("图书1200册");
    expect(result.body).not.toMatch(/用户|任务|目标受众|面向人群|标题：|正文：|配图：/u);
    expect(result.body.length).toBeGreaterThan(500);
    expect(result.titles[0]).not.toContain("参考爆款");
  });
});
