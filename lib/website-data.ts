export interface RegistryRow {
  key: string;
  label: string;
  value: string;
  monospace?: boolean;
  copyable?: boolean;
}

export interface ServiceDomain {
  id: "fulao" | "jiekun" | "jiugu" | "zhucan";
  index: string;
  title: string;
  subtitle: string;
  description: string;
  isPrimaryFocus: boolean;
  imagePath: string;
  imageAlt: string;
  imageCaption: string;
}

export interface StoryChapter {
  index: string;
  heading: string;
  body: string;
}

export interface BeneficiaryCanteen {
  id: string;
  name: string;
  location: string;
  detail: string;
}

export interface ContactTopic {
  id: string;
  label: string;
  smsDraft: string;
}

export const CHENXI_ORG = {
  fullName: "昆明市官渡区晨希公益服务中心",
  shortName: "晨希公益",
  regionLabel: "云南 · 昆明官渡",
  creditCode: "52530111MJT441289A",
  legalRepresentative: "武志国",
  representativeRole: "法定代表人 / 理事长",
  establishedDate: "2024年5月8日",
  registeredCapital: "3万元",
  registeredAddress: "云南省昆明市官渡区广福路银海幸福广场A座10楼",
  registrationAuthority: "昆明市官渡区民政局",
  registrationAuthorityShort: "官渡区民政局",
  businessScope: "开展济困、扶老、救孤、助残等公益服务活动",
  statusLabel: "正常",
  validUntil: "2028年5月7日",
  phoneRaw: "17844566683",
  heroHeadlineTop: "晨光里的",
  heroHeadlineBottom: "那一碗热饭",
  heroLead:
    "昆明市官渡区晨希公益服务中心立足官渡、扎根社区，围绕济困、扶老、救孤、助残开展务实公益行动，把温和而长久的陪伴落进邻里的日常烟火。",
  prologueQuote:
    "公益不必是遥远的宏大叙事。对许多社区长者而言，它可以是中午端上桌的一碗热米饭，也可以是食堂后厨里多出的一双搭把手。",
} as const;

export const HERO_VISUAL = {
  imagePath: "/images/chenxi-hero-cinema.webp",
  imageAlt: "清晨暖光洒入昆明社区食堂木桌与热米饭的电影感纪实摄影",
} as const;

export const ELDERLY_CANTEEN_STORY = {
  dateLabel: "2025年3月",
  publishedDate: "2025年3月13日",
  sourceName: "官渡区人民政府官网",
  title: "助力老年幸福食堂公益行动",
  lead: "把米和油送进社区后厨，再留下来把热饭端到老人手边。",
  wideImagePath: "/images/chenxi-canteen-kitchen.webp",
  wideImageAlt: "晨光中的社区老年幸福食堂备餐台、大米与食用油纪实画面",
  portraitImagePath: "/images/chenxi-volunteer-warmth.webp",
  portraitImageAlt: "志愿者在晨光木桌前为社区长者轻手端上热饭的温暖瞬间",
  chapters: [
    {
      index: "一",
      heading: "把米和油，送到最需要的社区后厨",
      body: "2025年3月，昆明市官渡区晨希公益服务中心先后走进双龙桥社区老年幸福食堂与佴家湾社区老年幸福食堂，定向捐赠大米和食用油。这批物资直接投入两座食堂的日常烹饪，实实在在缓解了社区助餐点的食材采购压力。",
    },
    {
      index: "二",
      heading: "送完物资，留下来一起备餐与送餐",
      body: "物资送达并非行动的终点。捐赠结束后，中心工作人员没有匆匆离开，而是作为志愿者留在食堂一线，与社区伙伴一起协助备餐、分餐和送餐，把对长者的惦念落在一餐一饭的细微处。",
    },
  ] satisfies StoryChapter[],
  beneficiaries: [
    {
      id: "shuanglongqiao",
      name: "双龙桥社区老年幸福食堂",
      location: "昆明市官渡区",
      detail: "捐赠日常烹饪所需大米与食用油，并由中心人员现场志愿协助备餐与送餐。",
    },
    {
      id: "erjiawan",
      name: "佴家湾社区老年幸福食堂",
      location: "昆明市官渡区",
      detail: "定向捐赠米油保障日常助餐供应，捐赠后留驻食堂一线参与备餐送餐服务。",
    },
  ] satisfies BeneficiaryCanteen[],
  leaderStatement: {
    quote: "未来将持续关注老年助餐公益事业。",
    speaker: "武志国",
    role: "昆明市官渡区晨希公益服务中心 理事长",
  },
} as const;

export const SERVICE_DOMAINS: ServiceDomain[] = [
  {
    id: "fulao",
    index: "01",
    title: "扶老",
    subtitle: "当前深耕方向 · 社区老年助餐",
    description:
      "聚焦社区长者的日常就餐与晚年陪伴，持续关注老年幸福食堂运转，通过米油等基础食材支持与一线备餐、送餐志愿协同，让家门口的一餐热饭更稳、更暖。",
    isPrimaryFocus: true,
    imagePath: "/images/chenxi-volunteer-warmth.webp",
    imageAlt: "社区扶老助餐与日常陪伴画面",
    imageCaption: "一餐一饭的细水长流，是社区扶老最踏实的落点。",
  },
  {
    id: "jiekun",
    index: "02",
    title: "济困",
    subtitle: "法定服务领域 · 邻里帮扶",
    description:
      "面向官渡区及周边遭遇阶段性生活困难的家庭与个体，依法开展务实的生活物资帮扶与社区支持，在急难时刻搭一把手。",
    isPrimaryFocus: false,
    imagePath: "/images/chenxi-canteen-kitchen.webp",
    imageAlt: "社区生活物资筹备与暖光厨房画面",
    imageCaption: "立足基层真实所需，让生活帮扶直抵烟火日常。",
  },
  {
    id: "jiugu",
    index: "03",
    title: "救孤",
    subtitle: "法定服务领域 · 成长守护",
    description:
      "在登记业务范围内持续关注困境与孤残儿童的成长关怀，始终秉持尊重受助者隐私与尊严的原则，守护温和安稳的成长空间。",
    isPrimaryFocus: false,
    imagePath: "/images/chenxi-community-courtyard.webp",
    imageAlt: "清晨阳光洒满的宁静昆明社区庭院画面",
    imageCaption: "以克制而温柔的守望，陪伴每一棵幼苗向阳生长。",
  },
  {
    id: "zhucan",
    index: "04",
    title: "助残",
    subtitle: "法定服务领域 · 社区融入",
    description:
      "关注残障人士的日常生活支持与社区友好融入，与基层社区和志愿力量一道，探索更可持续的身旁助残服务。",
    isPrimaryFocus: false,
    imagePath: "/images/chenxi-community-courtyard.webp",
    imageAlt: "温和宁静的社区无障碍日常空间画面",
    imageCaption: "在熟悉的邻里之间，共同营造包容、友善的社区日常。",
  },
];

export const REGISTRY_ROWS: RegistryRow[] = [
  {
    key: "fullName",
    label: "机构全称",
    value: CHENXI_ORG.fullName,
  },
  {
    key: "creditCode",
    label: "统一社会信用代码",
    value: CHENXI_ORG.creditCode,
    monospace: true,
    copyable: true,
  },
  {
    key: "legalRepresentative",
    label: "法定代表人 / 理事长",
    value: CHENXI_ORG.legalRepresentative,
  },
  {
    key: "establishedDate",
    label: "成立日期",
    value: CHENXI_ORG.establishedDate,
    monospace: true,
  },
  {
    key: "registeredCapital",
    label: "注册资本",
    value: CHENXI_ORG.registeredCapital,
  },
  {
    key: "registrationAuthority",
    label: "登记机关",
    value: CHENXI_ORG.registrationAuthority,
  },
  {
    key: "status",
    label: "当前状态与期限",
    value: `${CHENXI_ORG.statusLabel}（营业期限至 ${CHENXI_ORG.validUntil}）`,
  },
  {
    key: "businessScope",
    label: "经营范围",
    value: CHENXI_ORG.businessScope,
  },
  {
    key: "registeredAddress",
    label: "注册地址",
    value: CHENXI_ORG.registeredAddress,
    copyable: true,
  },
];

export const CONTACT_TOPICS: ContactTopic[] = [
  {
    id: "canteen",
    label: "社区助餐合作",
    smsDraft: "您好，我想咨询昆明市官渡区晨希公益服务中心的社区老年幸福食堂合作事宜。",
  },
  {
    id: "supplies",
    label: "米油物资对接",
    smsDraft: "您好，我希望了解向晨希公益服务中心定向捐赠米油等物资的对接方式。",
  },
  {
    id: "volunteer",
    label: "志愿服务报名",
    smsDraft: "您好，我有意参与晨希公益服务中心的社区备餐、送餐或扶老志愿服务。",
  },
  {
    id: "general",
    label: "其他公益咨询",
    smsDraft: "您好，我想咨询昆明市官渡区晨希公益服务中心的相关公益合作事宜。",
  },
];

export const NAV_ITEMS = [
  { id: "story", label: "事迹" },
  { id: "mission", label: "领域" },
  { id: "about", label: "关于" },
  { id: "contact", label: "联系" },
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

export function buildSmsHref(rawPhone: string, body?: string): string {
  const digits = rawPhone.replace(/\D/g, "");
  if (!body) {
    return `sms:${digits}`;
  }
  return `sms:${digits}?body=${encodeURIComponent(body)}`;
}

export function buildAmapSearchHref(address: string): string {
  return `https://uri.amap.com/search?keyword=${encodeURIComponent(address)}`;
}
