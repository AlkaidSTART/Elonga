import type { Metadata } from "next";
import { PublicWebsiteView } from "@/components/website/PublicWebsiteView";
import { CHENXI_ORGANIZATION } from "@/lib/website-data";

export const metadata: Metadata = {
  title: `${CHENXI_ORGANIZATION.fullName} — 官方网站`,
  description:
    "昆明市官渡区晨希公益服务中心官方对外展示网站，公开机构登记信息、助力老年幸福食堂公益事迹、四大法定服务领域及公益合作与志愿联系方式。",
};

export default function PublicWebsitePage() {
  return <PublicWebsiteView />;
}
