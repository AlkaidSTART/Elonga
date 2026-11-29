import type { Metadata } from "next";
import { preload } from "react-dom";
import { PublicWebsiteView } from "@/components/website/PublicWebsiteView";
import { CHENXI_ORG, WEBSITE_HERO_MEDIA } from "@/lib/website-data";

export const metadata: Metadata = {
  title: `${CHENXI_ORG.fullName} — 官方网站`,
  description:
    "昆明市官渡区晨希公益服务中心官方网站，记录助力社区老年幸福食堂等公益行动，公开机构登记档案与联系方式。",
};

export default function PublicWebsitePage() {
  preload(WEBSITE_HERO_MEDIA.src, {
    as: "image",
    type: "image/webp",
    fetchPriority: "high",
  });

  return <PublicWebsiteView />;
}
