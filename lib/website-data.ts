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
  motto: string;
  isPrimaryFocus: boolean;
}

export interface StoryChapter {
  index: string;
  code: string;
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

export interface HeroMetricFact {
  value: string;
  label: string;
  detail: string;
  monospace?: boolean;
}

export interface WebsiteHeroMedia {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  blurDataURL: string;
}

export interface CommunityPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  dateLabel: string;
  width: number;
  height: number;
  orientation: "landscape" | "portrait";
}

export interface CommunityMoment {
  id: string;
  src: string;
  alt: string;
  index: string;
  title: string;
  body: string;
  dateLabel: string;
  width: number;
  height: number;
}

export interface ProjectMetric {
  value: string;
  label: string;
  detail: string;
  monospace?: boolean;
}

export interface ProjectService {
  index: string;
  title: string;
  target: string;
  description: string;
}

export const WEBSITE_HERO_MEDIA: WebsiteHeroMedia = {
  src: "/images/chenxi-canteen-hero.webp",
  alt: "晨光洒满社区老年幸福食堂：身着暖橙色马甲的志愿者俯身与微笑的长者亲切交流，餐桌上摆着热腾腾的饭菜",
  caption: "晨光里的社区幸福食堂 · 暖橙相伴，一餐热饭",
  width: 1024,
  height: 576,
  blurDataURL:
    "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAABwBACdASoYAA4APtFUo0uoJKMhsAgBABoJaACdACHgb4V1nrkbcZeASD8W6AD+7g135TMFPo7ttS+N2t1fgISghfugr7UgI48oy7Dk3XsB5N9fJQ4bB6VlL6t0KRAaydwitLkXx1PyDFY43Q+5DC/zchIZIorWxrdmIA7n4JI5yd3BEvjt62bZIgGDof8cgOVcAAAA",
};

export const CHENXI_ORG = {
  fullName: "昆明市官渡区晨希公益服务中心",
  shortName: "晨希公益",
  regionLabel: "云南 · 昆明官渡",
  creditCode: "52530111MJT441289A",
  legalRepresentative: "武志国",
  representativeRole: "法定代表人 / 理事长",
  establishedDate: "2024年5月8日",
  establishedShort: "2024.05",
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
    "立足官渡，扎根社区。围绕济困、扶老、救孤、助残开展务实公益行动，把温和而长久的陪伴落进邻里日常。",
  prologueQuoteLead: "公益不必是遥远的宏大叙事。对许多社区长者而言，它可以是",
  prologueQuoteHighlight: "中午端上桌的一碗热米饭",
  prologueQuoteTail: "，也可以是食堂后厨里多出的一双搭把手。",
  prologueQuote:
    "公益不必是遥远的宏大叙事。对许多社区长者而言，它可以是中午端上桌的一碗热米饭，也可以是食堂后厨里多出的一双搭把手。",
} as const;

export const HERO_METRICS: HeroMetricFact[] = [
  {
    value: CHENXI_ORG.establishedShort,
    label: "依法登记成立",
    detail: "官渡区民政局核准",
    monospace: true,
  },
  {
    value: "2 座食堂",
    label: "社区助餐一线",
    detail: "双龙桥 · 佴家湾",
  },
  {
    value: "4 大领域",
    label: "法定公益服务",
    detail: "扶老 · 济困 · 救孤 · 助残",
  },
];

export const ELDERLY_CANTEEN_STORY = {
  dateLabel: "2025年3月",
  publishedDate: "2025年3月13日",
  sourceName: "官渡区人民政府官网",
  title: "助力老年幸福食堂公益行动",
  lead: "把米和油送进社区后厨，再留下来把热饭端到老人手边。",
  chapters: [
    {
      index: "一",
      code: "01 · 物资抵达",
      heading: "把米和油，送到最需要的社区后厨。",
      body: "2025年3月，昆明市官渡区晨希公益服务中心先后走进双龙桥社区老年幸福食堂与佴家湾社区老年幸福食堂，定向捐赠大米和食用油，直接投入两座食堂的日常烹饪，实实在在缓解社区助餐点的食材采购压力。",
    },
    {
      index: "二",
      code: "02 · 志愿留驻",
      heading: "送完物资，留下来一起备餐与送餐。",
      body: "物资送达并非行动的终点。捐赠结束后，中心工作人员作为志愿者留在食堂一线，与社区伙伴一起协助备餐、分餐和送餐，把对长者的惦念落在一餐一饭的细微处。",
    },
  ] satisfies StoryChapter[],
  beneficiaries: [
    {
      id: "shuanglongqiao",
      name: "双龙桥社区老年幸福食堂",
      location: "昆明市官渡区",
      detail: "捐赠日常烹饪所需大米与食用油，现场志愿协助备餐与送餐。",
    },
    {
      id: "erjiawan",
      name: "佴家湾社区老年幸福食堂",
      location: "昆明市官渡区",
      detail: "定向捐赠米油保障日常助餐供应，留驻一线参与备餐送餐服务。",
    },
  ] satisfies BeneficiaryCanteen[],
  leaderStatement: {
    quote: "未来将持续关注老年助餐公益事业。",
    speaker: "武志国",
    role: "昆明市官渡区晨希公益服务中心 理事长",
  },
} as const;

export const WARM_SUNLIGHT_PROJECT = {
  name: "彩云拾光·暖阳社区",
  subtitle: "云南省社区困难老年人关爱服务项目",
  statusLabel: "2027 一期计划",
  period: "2027年1月 — 2027年12月",
  serviceArea: "云南 · 昆明 · 10个社区",
  publicFundraiser: "昆明市慈善总会",
  executor: CHENXI_ORG.fullName,
  lead: "以10个社区“暖阳驿站”为固定载体，把探访陪伴、健康支持、老年教育、节庆活动送到老人家门口，为300名老人建立“一户一档”，其中100名重点对象获得持续跟进。",
  foundation:
    "2026年7月，中心获得中国社会福利基金会“时光花园美好社区”项目20万元执行款，在昆明完成站点对接、活动组织、志愿者动员与财务凭证归集的完整流程。暖阳社区项目在此基础上，从活动型服务走向“固定站点＋个案跟进”。",
  fundraisingGoal: "1,600,000 元",
  directServiceShare: "90.50%",
  managementFeeShare: "9.50%",
} as const;

export const PROJECT_METRICS: ProjectMetric[] = [
  {
    value: "10 个",
    label: "暖阳驿站",
    detail: "主城老旧小区4个 · 城郊结合部3个 · 县城3个",
    monospace: true,
  },
  {
    value: "300 份",
    label: "一户一档",
    detail: "其中100名困难老人获得持续跟进",
    monospace: true,
  },
  {
    value: "600 人",
    label: "银龄互助志愿队",
    detail: "年度志愿服务不少于1,500人次",
    monospace: true,
  },
  {
    value: WARM_SUNLIGHT_PROJECT.fundraisingGoal,
    label: "一期筹款目标",
    detail: "直接服务支出占90.50%",
    monospace: true,
  },
];

export const PROJECT_SERVICES: ProjectService[] = [
  {
    index: "01",
    title: "暖阳敲门",
    target: "400 人次探访陪伴",
    description:
      "每个社区10名重点对象、每人每年不少于4次入户探访，固定结对，先敲门、再建立长久信任。",
  },
  {
    index: "02",
    title: "暖阳康护",
    target: "40 场 / 2,000+ 人次",
    description:
      "联合社区卫生服务中心开展血压血糖、眼底、骨密度、认知筛查与用药指导，异常情况及时转介。",
  },
  {
    index: "03",
    title: "暖阳学堂",
    target: "120 场 / 3,600+ 人次",
    description:
      "围绕数字素养、健康养生、文化艺术与安全防护开课，让长者在家门口学得会、用得上的新技能。",
  },
  {
    index: "04",
    title: "暖阳节庆",
    target: "40 场 / 2,000+ 人次",
    description: "在春节、端午、中秋、重阳组织社区节庆与敬老礼，为独居老人留出值得期待的日子。",
  },
];

export const COMMUNITY_PHOTOS: CommunityPhoto[] = [
  {
    id: "community-support",
    src: "/images/community-impact/2026-09-community-support.webp",
    alt: "社区志愿者与工作人员在官渡区社会救助改革创新试点物资发放现场合影",
    caption: "社会救助改革创新试点物资发放现场",
    dateLabel: "2026.09.16",
    width: 1280,
    height: 960,
    orientation: "landscape",
  },
  {
    id: "mid-autumn-gathering",
    src: "/images/community-impact/2026-09-mid-autumn-gathering.webp",
    alt: "社区长者和志愿者围坐在活动室共同参加中秋主题活动",
    caption: "社区长者围坐交流，共迎中秋",
    dateLabel: "2026.09.16",
    width: 1280,
    height: 720,
    orientation: "landscape",
  },
  {
    id: "mid-autumn-celebration",
    src: "/images/community-impact/2026-09-mid-autumn-celebration.webp",
    alt: "长润社区中秋主题活动中，参与者手捧制作好的月饼合影",
    caption: "长润社区中秋主题活动",
    dateLabel: "2026.09.16",
    width: 1280,
    height: 720,
    orientation: "landscape",
  },
  {
    id: "community-visit",
    src: "/images/community-impact/2026-09-community-visit.webp",
    alt: "社区工作人员与长者在活动室内手持生活物资合影",
    caption: "把生活物资送到社区长者手中",
    dateLabel: "2026.09.16",
    width: 1280,
    height: 720,
    orientation: "landscape",
  },
  {
    id: "community-gifts",
    src: "/images/community-impact/2026-09-community-gifts.webp",
    alt: "志愿者与社区居民在社区党群服务中心前合影",
    caption: "社区探访与物资发放",
    dateLabel: "2026.09.16",
    width: 1280,
    height: 720,
    orientation: "landscape",
  },
  {
    id: "mid-autumn-gifts",
    src: "/images/community-impact/2026-09-mid-autumn-gifts.webp",
    alt: "社区长者和志愿者手拿中秋慰问物资在活动室合影",
    caption: "中秋慰问物资发放现场",
    dateLabel: "2026.09.16",
    width: 1280,
    height: 669,
    orientation: "landscape",
  },
  {
    id: "elder-home-visit",
    src: "/images/community-impact/2026-09-elder-home-visit.webp",
    alt: "志愿者带着生活物资入户探望社区长者",
    caption: "入户探访，了解长者近况",
    dateLabel: "2026.09.17",
    width: 900,
    height: 1600,
    orientation: "portrait",
  },
  {
    id: "home-care-visit",
    src: "/images/community-impact/2026-09-home-care-visit.webp",
    alt: "志愿者与社区长者在居民家中交流并送上慰问物资",
    caption: "志愿者入户陪伴社区长者",
    dateLabel: "2026.09.17",
    width: 1280,
    height: 720,
    orientation: "landscape",
  },
];

export const COMMUNITY_MOMENTS: CommunityMoment[] = [
  {
    id: "home-visit",
    src: "/images/community-impact/moments/moment-home-visit.webp",
    alt: "志愿者在社区长者家中围坐交流，并送上生活物资",
    index: "01",
    title: "门打开以后，陪伴才开始。",
    body: "志愿者入户探访社区长者，送去生活物资，也坐下来听一听最近的身体、用药和生活近况。",
    dateLabel: "2026.09.17",
    width: 1280,
    height: 1129,
  },
  {
    id: "mooncake",
    src: "/images/community-impact/moments/moment-mooncake.webp",
    alt: "长润社区中秋主题活动上，长者们手捧自己制作的月饼合影",
    index: "02",
    title: "一只月饼，让节日重新有了相聚。",
    body: "长润社区中秋主题活动上，长者们一起做月饼、聊家常，熟悉的邻里关系在笑声里重新聚拢。",
    dateLabel: "2026.09.16",
    width: 1280,
    height: 971,
  },
  {
    id: "supplies",
    src: "/images/community-impact/moments/moment-supplies.webp",
    alt: "社区长者和志愿者手拿中秋慰问物资在活动现场合影",
    index: "03",
    title: "把生活所需，稳稳递到手里。",
    body: "从米油到节日慰问品，物资不只是物件，它让一次见面、一次问候有了最具体的由头。",
    dateLabel: "2026.09.16",
    width: 1280,
    height: 822,
  },
];

export const REGISTRATION_CERTIFICATE = {
  src: "/images/community-impact/org-registration-certificate-horizontal.webp",
  alt: "昆明市官渡区晨希公益服务中心民办非企业单位登记证书",
  title: "民办非企业单位登记证书",
  issuer: "昆明市官渡区民政局",
  issuedDate: "2024年5月8日",
  width: 1800,
  height: 1300,
} as const;

export const SERVICE_DOMAINS: ServiceDomain[] = [
  {
    id: "fulao",
    index: "01",
    title: "扶老",
    subtitle: "当前深耕方向 · 社区老年助餐",
    description:
      "聚焦社区长者的日常就餐与晚年陪伴，持续关注老年幸福食堂运转，通过米油等基础食材支持与一线备餐、送餐志愿协同，让家门口的一餐热饭更稳、更暖。",
    motto: "一餐一饭的细水长流，是社区扶老最踏实的落点。",
    isPrimaryFocus: true,
  },
  {
    id: "jiekun",
    index: "02",
    title: "济困",
    subtitle: "法定服务领域 · 邻里帮扶",
    description:
      "面向官渡区及周边遭遇阶段性生活困难的家庭与个体，依法开展务实的生活物资帮扶与社区支持，在急难时刻搭一把手。",
    motto: "立足基层真实所需，让生活帮扶直抵烟火日常。",
    isPrimaryFocus: false,
  },
  {
    id: "jiugu",
    index: "03",
    title: "救孤",
    subtitle: "法定服务领域 · 成长守护",
    description:
      "在登记业务范围内持续关注困境与孤残儿童的成长关怀，始终秉持尊重受助者隐私与尊严的原则，守护温和安稳的成长空间。",
    motto: "以克制而温柔的守望，陪伴每一棵幼苗向阳生长。",
    isPrimaryFocus: false,
  },
  {
    id: "zhucan",
    index: "04",
    title: "助残",
    subtitle: "法定服务领域 · 社区融入",
    description:
      "关注残障人士的日常生活支持与社区友好融入，与基层社区和志愿力量一道，探索更可持续的身旁助残服务。",
    motto: "在熟悉的邻里之间，共同营造包容友善的日常。",
    isPrimaryFocus: false,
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
    value: `${CHENXI_ORG.statusLabel}（至 ${CHENXI_ORG.validUntil}）`,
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
  { id: "story", label: "行动" },
  { id: "impact", label: "足迹" },
  { id: "mission", label: "领域" },
  { id: "about", label: "档案" },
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
