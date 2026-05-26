export type NewsItem = {
  id: string;
  title: string;
  slug: string;
  category: "dongtai" | "gonggao" | "dangjian" | "meiti";
  date: string;
  summary?: string;
  cover?: string;
  isTop?: boolean;
};

export type BannerItem = {
  id: string;
  title: string;
  subtitle?: string;
  image: string;
  link?: string;
};

export type EventItem = {
  id: string;
  title: string;
  slug: string;
  date: string;
  location: string;
  status: "upcoming" | "ended";
  cover?: string;
};

export type MemberItem = {
  id: string;
  name: string;
  industry: string;
  logo?: string;
};

/** 深圳商务会议场景 */
const IMG_MEETING =
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=85";
const IMG_CONFERENCE =
  "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200&q=85";
const IMG_BUSINESS =
  "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&q=85";
const IMG_CITY =
  "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80";

export const banners: BannerItem[] = [
  {
    id: "1",
    title: "深圳市安化商会",
    subtitle: "凝聚乡谊 共谋发展 服务会员",
    image: "meeting",
  },
  {
    id: "2",
    title: "2026年新春联谊会圆满举行",
    subtitle: "乡音乡情 共建湾区",
    image: "conference",
    link: "/events",
  },
  {
    id: "3",
    title: "商会理事会工作会议召开",
    subtitle: "共商发展大计",
    image: "business",
    link: "/news",
  },
];

export const heroBgMap: Record<string, string> = {
  meeting: IMG_MEETING,
  conference: IMG_CONFERENCE,
  business: IMG_BUSINESS,
  city: IMG_CITY,
};

export const topNews: NewsItem[] = [
  {
    id: "1",
    title: "深圳市安化商会召开2026年第一次理事会会议",
    slug: "2026-council-meeting",
    category: "dongtai",
    date: "2026-05-18",
    isTop: true,
  },
  {
    id: "2",
    title: "关于举办「湾区安商沙龙」活动的通知",
    slug: "bay-area-salon",
    category: "gonggao",
    date: "2026-05-15",
    isTop: true,
  },
  {
    id: "3",
    title: "商会党支部开展主题党日学习活动",
    slug: "party-day-study",
    category: "dangjian",
    date: "2026-05-12",
    isTop: true,
  },
  {
    id: "4",
    title: "关于2026年度会费缴纳的通知",
    slug: "fee-2026",
    category: "gonggao",
    date: "2026-05-10",
  },
  {
    id: "5",
    title: "深圳安化商会代表团赴安化考察交流",
    slug: "anhua-visit",
    category: "dongtai",
    date: "2026-05-16",
  },
  {
    id: "6",
    title: "会员企业走进前海政策解读会举行",
    slug: "qianhai-policy",
    category: "dongtai",
    date: "2026-05-14",
  },
];

export const notices: NewsItem[] = [
  {
    id: "n1",
    title: "关于2026年度会费缴纳的通知",
    slug: "fee-2026",
    category: "gonggao",
    date: "2026-05-10",
  },
  {
    id: "n2",
    title: "商会办公地址变更公告",
    slug: "address-change",
    category: "gonggao",
    date: "2026-05-08",
  },
  {
    id: "n3",
    title: "关于开展会员信息核对工作的通知",
    slug: "member-verify",
    category: "gonggao",
    date: "2026-05-05",
  },
  {
    id: "n4",
    title: "关于征集商会宣传片素材的启事",
    slug: "video-collect",
    category: "gonggao",
    date: "2026-05-01",
  },
  {
    id: "n5",
    title: "商会章程（修订草案）公示",
    slug: "charter-draft",
    category: "gonggao",
    date: "2026-04-28",
  },
  {
    id: "n6",
    title: "关于召开年度会员大会的通知",
    slug: "annual-meeting",
    category: "gonggao",
    date: "2026-04-25",
  },
];

export const newsList: NewsItem[] = [
  {
    id: "d1",
    title: "深圳安化商会代表团赴安化考察交流",
    slug: "anhua-visit",
    category: "dongtai",
    date: "2026-05-16",
  },
  {
    id: "d2",
    title: "会员企业走进前海：政策解读与对接会",
    slug: "qianhai-policy",
    category: "dongtai",
    date: "2026-05-14",
  },
  {
    id: "d3",
    title: "商会青年企业家委员会正式成立",
    slug: "youth-committee",
    category: "dongtai",
    date: "2026-05-11",
  },
  {
    id: "d4",
    title: "2026年第一季度新会员欢迎仪式举行",
    slug: "new-members-q1",
    category: "dongtai",
    date: "2026-05-09",
  },
  {
    id: "d5",
    title: "商会参与「百县千镇万村」结对帮扶项目启动",
    slug: "rural-support",
    category: "dongtai",
    date: "2026-05-06",
  },
  {
    id: "d6",
    title: "商会与深圳市工商联签署合作备忘录",
    slug: "cooperation-mou",
    category: "dongtai",
    date: "2026-05-04",
  },
];

export const partyNews: NewsItem[] = [
  {
    id: "p1",
    title: "商会党支部召开组织生活会",
    slug: "org-life-meeting",
    category: "dangjian",
    date: "2026-05-13",
  },
  {
    id: "p2",
    title: "学习贯彻党的二十大精神专题研讨",
    slug: "20th-spirit",
    category: "dangjian",
    date: "2026-05-07",
  },
  {
    id: "p3",
    title: "党员志愿者走进社区开展公益服务",
    slug: "volunteer-community",
    category: "dangjian",
    date: "2026-05-03",
  },
  {
    id: "p4",
    title: "商会党支部开展廉政教育学习",
    slug: "integrity-edu",
    category: "dangjian",
    date: "2026-04-30",
  },
];

export const events: EventItem[] = [
  {
    id: "e1",
    title: "2026湾区安商沙龙（第一期）",
    slug: "bay-salon-1",
    date: "2026-06-15",
    location: "深圳市福田区",
    status: "upcoming",
  },
  {
    id: "e2",
    title: "会员企业投融资对接会",
    slug: "invest-match",
    date: "2026-06-28",
    location: "深圳市南山区",
    status: "upcoming",
  },
  {
    id: "e3",
    title: "安化名优产品深圳推介会",
    slug: "anhua-products",
    date: "2026-04-20",
    location: "深圳会展中心",
    status: "ended",
  },
  {
    id: "e4",
    title: "商会年度羽毛球友谊赛",
    slug: "badminton-2026",
    date: "2026-03-18",
    location: "深圳市体育中心",
    status: "ended",
  },
];

export const members: MemberItem[] = [
  { id: "m1", name: "深圳湘商实业有限公司", industry: "制造业" },
  { id: "m2", name: "湾区建设集团有限公司", industry: "建筑工程" },
  { id: "m3", name: "安化茶业（深圳）有限公司", industry: "食品饮料" },
  { id: "m4", name: "鹏程科技创新中心", industry: "科技服务" },
  { id: "m5", name: "深港供应链管理有限公司", industry: "现代物流" },
  { id: "m6", name: "梅山文化传媒有限公司", industry: "文化传媒" },
  { id: "m7", name: "益阳特色农产品展销中心", industry: "商贸流通" },
  { id: "m8", name: "安化黄精健康产业公司", industry: "大健康" },
];

export const aboutIntro = {
  title: "商会简介",
  paragraphs: [
    "深圳市安化商会是在深圳市民政局登记注册、由在深安化籍企业家及各界人士自愿组成的非营利性社会团体。商会始终秉承「团结、服务、创新、共赢」的宗旨，积极搭建政企沟通桥梁，维护会员合法权益。",
    "商会现有会员企业二百余家，涵盖制造、建筑、科技、商贸、文化等多个行业领域，致力于推动深圳与安化两地经贸往来，参与家乡公益与乡村振兴事业。",
  ],
  highlights: [
    { label: "成立年份", value: "2015年" },
    { label: "登记状态", value: "市民政局注册" },
    { label: "会员企业", value: "280余家" },
    { label: "年度活动", value: "120余场" },
  ],
};

export const friendLinks = [
  { label: "深圳市人民政府", href: "https://www.sz.gov.cn" },
  { label: "安化县人民政府", href: "#" },
  { label: "深圳市工商联", href: "#" },
  { label: "湖南省驻深办", href: "#" },
];

export const quickEntries = [
  { label: "入会指南", href: "/service/join" },
  { label: "在线申请", href: "/service/apply" },
  { label: "会员风采", href: "/service/members" },
  { label: "商会活动", href: "/events" },
  { label: "资源对接", href: "/resource" },
  { label: "联系我们", href: "/contact" },
];
