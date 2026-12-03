import { describe, expect, it } from "vitest";
import { sanitizeManuscriptText, sanitizeManuscriptTitle } from "./manuscript";

describe("manuscript sanitization", () => {
  it("removes prompt scaffolding while keeping the actual article", () => {
    const source = [
      "好的，以下是根据您的要求完成的完整文章：",
      "用户：希望写一篇乡村儿童阅读的公益稿",
      "任务：完成一篇可直接发布的文章",
      "标题：一本书，点亮一间乡村图书角",
      "正文：在村小的教室里，书架曾被放在最不起眼的角落。",
      "孩子们下课以后，会围在窗边读一本已经翻旧的书。",
      "配图：志愿者整理图书",
      "结尾：愿每一本被认真打开的书，都能陪孩子走得更远。",
    ].join("\n");

    expect(sanitizeManuscriptText(source)).toBe(
      [
        "在村小的教室里，书架曾被放在最不起眼的角落。",
        "孩子们下课以后，会围在窗边读一本已经翻旧的书。",
        "愿每一本被认真打开的书，都能陪孩子走得更远。",
      ].join("\n"),
    );
  });

  it("removes image placeholders without deleting surrounding prose", () => {
    const source =
      "第一张照片里孩子们正在整理图书。[图片1]\n\n【配图：志愿者在书架旁】\n\n![现场照片](data:image/png;base64,AAAA)\n\n他们讨论着下一本书该放在哪里。";

    expect(sanitizeManuscriptText(source)).toBe(
      "第一张照片里孩子们正在整理图书。\n\n他们讨论着下一本书该放在哪里。",
    );
  });

  it("does not rewrite ordinary prose that mentions users, tasks, or photos", () => {
    const source =
      "志愿者先了解用户最真实的需求，再一起拆解任务。\n\n照片记录的不是完美瞬间，而是每个人认真参与的过程。";

    expect(sanitizeManuscriptText(source)).toBe(source);
  });

  it("normalizes title labels and inline image placeholders", () => {
    expect(sanitizeManuscriptTitle("## 标题：把一本书送到孩子手里[图片1]")).toBe(
      "把一本书送到孩子手里",
    );
  });
});
