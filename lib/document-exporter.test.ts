import { describe, expect, it } from "vitest";
import { buildDocumentBlocks, type AssembledDocument } from "./document-exporter";

function createDocument(overrides: Partial<AssembledDocument> = {}): AssembledDocument {
  return {
    title: "把一本书送到孩子手里",
    platform: "wechat",
    platformName: "微信公众号",
    topic: "乡村儿童阅读",
    body: "",
    tags: ["乡村阅读", "公益助学"],
    algorithmTips: [],
    images: [],
    createdAt: 1_780_000_000_000,
    ...overrides,
  };
}

describe("buildDocumentBlocks", () => {
  it("turns the generated output into one clean manuscript flow", () => {
    const doc = createDocument({
      body: [
        "用户：写一篇乡村阅读公益稿",
        "任务：完成可使用成稿",
        "01 一本书能走多远",
        "下课铃响后，孩子们没有急着跑出教室，而是围到新书架旁。",
        "志愿者把最后一摞书放好，有人已经翻开第一页。",
      ].join("\n\n"),
    });

    const blocks = buildDocumentBlocks(doc);
    expect(blocks.map((block) => (block.type === "paragraph" ? block.text : "IMAGE"))).toEqual([
      "01 一本书能走多远",
      "下课铃响后，孩子们没有急着跑出教室，而是围到新书架旁。",
      "志愿者把最后一摞书放好，有人已经翻开第一页。",
    ]);
    expect(blocks.some((block) => block.type === "paragraph" && /用户|任务/.test(block.text))).toBe(
      false,
    );
  });

  it("places an image beside the paragraph that matches its caption", () => {
    const doc = createDocument({
      body: [
        "01 从一间安静的教室说起",
        "下课铃响后，孩子们围到新书架旁。",
        "志愿者把绘本按年龄分好，方便低年级孩子挑选。",
        "仓库里，最后一箱捐赠物资刚刚清点完成。",
        "这些书会在第二天一早被送到三所村小。",
      ].join("\n\n"),
      images: [
        {
          id: "img-1",
          name: "物资清点.png",
          caption: "志愿者清点捐赠物资",
          dataUrl: "data:image/png;base64,AAAA",
          width: 960,
          height: 600,
        },
      ],
    });

    const blocks = buildDocumentBlocks(doc);
    const imageIndex = blocks.findIndex((block) => block.type === "image");
    expect(imageIndex).toBeGreaterThan(3);
    expect(blocks[imageIndex - 1]).toEqual({
      type: "paragraph",
      text: "仓库里，最后一箱捐赠物资刚刚清点完成。",
    });
  });
});
