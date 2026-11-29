export interface RegistryField {
  key: string;
  label: string;
  value: string;
  monospace?: boolean;
  highlight?: boolean;
  fullWidth?: boolean;
}

export interface ServiceDomainItem {
  id: "jiekun" | "fulao" | "jiugu" | "zhucan";
  index: string;
  title: string;
  englishLabel: string;
  summary: string;
  focusTag?: string;
  isCurrentFocus: boolean;
}

export interface BeneficiarySite {
  id: string;
  name: string;
  district: string;
  supplies: string;
  volunteerWork: string;
}

export interface ActionTimelineStep {
  step: string;
  title: string;
  detail: string;
}

export interface PublicActionStory {
  id: string;
  dateLabel: string;
  publishedDate: string;
  title: string;
  subtitle: string;
  sourceName: string;
  summary: string;
  beneficiaries: BeneficiarySite[];
  timeline: ActionTimelineStep[];
  leaderQuote: {
    quote: string;
    speaker: string;
    role: string;
  };
  imagePath: string;
  imageAlt: string;
  imageDisclaimer: string;
}

export interface OrganizationIdentity {
  fullName: string;
  shortName: string;
  englishSubtitle: string;
  creditCode: string;
  legalRepresentative: string;
  representativeTitle: string;
  establishedDate: string;
  registeredCapital: string;
  registeredAddress: string;
  registrationAuthority: string;
  businessScope: string;
  statusLabel: string;
  validUntil: string;
  phoneRaw: string;
  heroTagline: string;
  heroLead: string;
  heroDescription: string;
}

export const CHENXI_ORGANIZATION: OrganizationIdentity = {
  fullName: "昆明市官渡区晨希公益服务中心",
  shortName: "晨希公益",
  englishSubtitle: "CHENXI PUBLIC WELFARE SERVICE CENTER · GUANDU, KUNMING",
  creditCode: "52530111MJT441289A",
  legalRepresentative: "武志国",
  representativeTitle: "法定代表人 / 理事长",
  establishedDate: "2024年5月8日",
  registeredCapital: "3万元",
  registeredAddress: "云南省昆明市官渡区广福路银海幸福广场A座10楼",
  registrationAuthority: "官渡区民政局",
  businessScope: "开展济困、扶老、救孤、助残等公益服务活动",
  statusLabel: "正常",
  validUntil: "2028年5月7日",
  phoneRaw: "17844566683",
  heroTagline: "晨光所至，烟火常暖",
  heroLead: "立足昆明官渡，以务实行动陪伴社区长者与需要帮助的邻里。",
  heroDescription:
    "昆明市官渡区晨希公益服务中心系经官渡区民政局依法登记成立的公益服务机构，围绕济困、扶老、救孤、助残四大领域开展基层公益服务，当前重点关注社区老年助餐与扶老公益实践。",
};

export const HERO_KEY_FACTS = [
  {
    label: "登记成立",
    value: "2024.05.08",
    note: "官渡区民政局依法核准登记",
  },
  {
    label: "服务范围",
    value: "4 大领域",
    note: "济困 · 扶老 · 救孤 · 助残",
  },
  {
    label: "机构存续",
    value: "登记正常",
    note: "有效期限至 2028 年 5 月 7 日",
  },
] as const;

export const FEATURED_PUBLIC_ACTION: PublicActionStory = {
  id: "guandu-elderly-canteen-2025-03",
  dateLabel: "2025年3月",
  publishedDate: "2025年3月13日",
  title: "助力老年幸福食堂公益行动",
  subtitle: "定向捐赠米油物资 · 现场志愿备餐与送餐",
  sourceName: "官渡区人民政府官网",
  summary:
    "2025年3月，昆明市官渡区晨希公益服务中心深入官渡区基层社区，先后向双龙桥社区老年幸福食堂与佴家湾社区老年幸福食堂捐赠大米和食用油，直接用于食堂日常烹饪以缓解食材采购压力；捐赠结束后，机构人员随即作为志愿者留在食堂协助备餐与送餐，将物资帮扶与一线陪伴落到实处。",
  beneficiaries: [
    {
      id: "shuanglongqiao",
      name: "双龙桥社区老年幸福食堂",
      district: "昆明市官渡区",
      supplies: "定向捐赠日常烹饪所需大米与食用油，缓解食堂食材采购压力",
      volunteerWork: "机构工作人员现场担任志愿者，参与老人餐食备餐与送餐协助",
    },
    {
      id: "erjiawan",
      name: "佴家湾社区老年幸福食堂",
      district: "昆明市官渡区",
      supplies: "定向捐赠日常烹饪所需大米与食用油，保障社区助餐稳定供应",
      volunteerWork: "捐赠完成后留驻食堂一线，协同开展备餐分装与送餐服务",
    },
  ],
  timeline: [
    {
      step: "01",
      title: "米油物资定向送达",
      detail:
        "面向双龙桥社区老年幸福食堂、佴家湾社区老年幸福食堂捐赠大米和食用油，直接投入食堂日常餐食烹饪，切实减轻社区食堂食材采购负担。",
    },
    {
      step: "02",
      title: "一线志愿备餐送餐",
      detail:
        "不止于物资交付——捐赠完成后，中心工作人员主动换上志愿角色，协助社区食堂完成备餐与送餐工作，陪伴长者吃上安心热饭。",
    },
    {
      step: "03",
      title: "政府官网公开记录",
      detail:
        "本次公益行动获官渡区人民政府官网于 2025 年 3 月 13 日公开发布报道，理事长武志国现场表态将持续关注老年助餐公益事业。",
    },
  ],
  leaderQuote: {
    quote: "未来将持续关注老年助餐公益事业。",
    speaker: "武志国",
    role: "昆明市官渡区晨希公益服务中心 理事长 / 法定代表人",
  },
  imagePath: "/images/chenxi-canteen-story.webp",
  imageAlt: "社区老年幸福食堂晨间备餐与米油捐赠主题编辑插画",
  imageDisclaimer:
    "画面为公益主题艺术插画。官渡区人民政府官网报道原文未附可下载独立照片，如需核验或获取活动现场历史影像资料，欢迎联系中心（17844566683）或官渡区民政局。",
};

export const SERVICE_DOMAINS: ServiceDomainItem[] = [
  {
    id: "fulao",
    index: "01",
    title: "扶老",
    englishLabel: "ELDERLY CARE",
    summary:
      "聚焦社区老年助餐与日常关怀，围绕老年幸福食堂提供米油等基础食材支持及备餐、送餐志愿协同，让社区长者就近吃上安心热饭。",
    focusTag: "当前重点关注",
    isCurrentFocus: true,
  },
  {
    id: "jiekun",
    index: "02",
    title: "济困",
    englishLabel: "COMMUNITY RELIEF",
    summary:
      "面向官渡区及周边存在阶段性生活困难的家庭与个体，依法开展务实的生活物资帮扶与社区支持服务。",
    isCurrentFocus: false,
  },
  {
    id: "jiugu",
    index: "03",
    title: "救孤",
    englishLabel: "CHILD SUPPORT",
    summary:
      "在登记业务范围内关注困境与孤残儿童的成长关怀需求，坚持尊重受助者隐私与尊严的帮扶原则。",
    isCurrentFocus: false,
  },
  {
    id: "zhucan",
    index: "04",
    title: "助残",
    englishLabel: "DISABILITY SUPPORT",
    summary:
      "关注残障人士的社区融入与日常照料支持需求，配合社区与公益伙伴探索可持续的助残公益服务。",
    isCurrentFocus: false,
  },
];

export const PLANNING_TRANSPARENCY_NOTE =
  "秉持真实、克制的信息公开原则：上述四大领域依据官渡区民政局核准之登记经营范围列示，当前可公开核实之实践重点为老年助餐与扶老公益方向；机构暂未对外发布正式年度计划或战略目标文件，后续形成正式规划及新增公益行动后将在本页持续更新公示。";

export const REGISTRY_FIELDS: RegistryField[] = [
  {
    key: "fullName",
    label: "机构全称",
    value: CHENXI_ORGANIZATION.fullName,
    fullWidth: true,
  },
  {
    key: "creditCode",
    label: "统一社会信用代码",
    value: CHENXI_ORGANIZATION.creditCode,
    monospace: true,
    highlight: true,
  },
  {
    key: "legalRepresentative",
    label: "法定代表人 / 理事长",
    value: CHENXI_ORGANIZATION.legalRepresentative,
  },
  {
    key: "establishedDate",
    label: "成立日期",
    value: CHENXI_ORGANIZATION.establishedDate,
    monospace: true,
  },
  {
    key: "registeredCapital",
    label: "注册资本",
    value: CHENXI_ORGANIZATION.registeredCapital,
  },
  {
    key: "registrationAuthority",
    label: "登记机关",
    value: CHENXI_ORGANIZATION.registrationAuthority,
  },
  {
    key: "status",
    label: "当前状态与营业期限",
    value: `${CHENXI_ORGANIZATION.statusLabel}（营业期限至 ${CHENXI_ORGANIZATION.validUntil}）`,
  },
  {
    key: "businessScope",
    label: "核准经营范围",
    value: CHENXI_ORGANIZATION.businessScope,
    fullWidth: true,
  },
  {
    key: "registeredAddress",
    label: "注册地址",
    value: CHENXI_ORGANIZATION.registeredAddress,
    fullWidth: true,
  },
];

export const DISAMBIGUATION_NOTICE = {
  title: "官方主体辨识与防混淆声明",
  body: "本机构为经云南省昆明市官渡区民政局依法登记的「昆明市官渡区晨希公益服务中心」（统一社会信用代码：52530111MJT441289A）。外省市名称相近的组织（如山西中阳「晨希爱心公益协会」、湖南长沙「晨希公益服务中心」等）均与本中心不是同一机构，彼此无隶属或业务关联，敬请公众在核验信息、开展合作或联系咨询时仔细甄别。",
  unrelatedExamples: ["晨希爱心公益协会（山西中阳）", "晨希公益服务中心（湖南长沙）"],
} as const;

export const COLLABORATION_CHANNELS = [
  {
    title: "老年助餐与社区合作",
    description: "欢迎官渡区各社区老年幸福食堂、街道社区就助餐物资帮扶与志愿协同事宜接洽。",
  },
  {
    title: "志愿服务与公益参与",
    description: "欢迎热心市民咨询社区备餐、送餐及扶老日常志愿服务，用点滴时间传递邻里温度。",
  },
  {
    title: "信息核验与影像资料",
    description: "如需核实机构登记信息或获取活动现场原始图文档案，请致电中心或联系官渡区民政局。",
  },
] as const;

export const WEBSITE_NAV_ITEMS = [
  { id: "story", label: "公益事迹" },
  { id: "mission", label: "服务领域" },
  { id: "credentials", label: "机构公示" },
  { id: "contact", label: "联系我们" },
] as const;

export function formatPhoneDisplay(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "");
  if (digits.length === 11) {
    return `${digits.slice(0, 3)} ${digits.slice(3, 7)} ${digits.slice(7)}`;
  }
  return rawPhone;
}

export function buildTelHref(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, "");
  return `tel:${digits}`;
}
