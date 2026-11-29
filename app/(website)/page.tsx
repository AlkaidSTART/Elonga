import type { Metadata } from "next";
import { PublicWebsiteView } from "@/components/website/PublicWebsiteView";
import { CHENXI_ORG } from "@/lib/website-data";

export const metadata: Metadata = {
  title: `${CHENXI_ORG.fullName} — 官方网站`,
  description:
    "昆明市官渡区晨希公益服务中心官方网站，记录助力社区老年幸福食堂等公益行动，公开机构登记档案与联系方式。",
};

export default function PublicWebsitePage() {
  return <PublicWebsiteView />;
}
