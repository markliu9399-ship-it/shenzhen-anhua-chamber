export const siteConfig = {
  name: "深圳市安化商会",
  shortName: "深圳安化商会",
  slogan: "凝聚乡谊 · 共谋发展 · 服务会员",
  description:
    "深圳市安化商会 official website — 服务会员、联结政企、促进深圳与安化两地经贸合作与公益事业发展。",
  defaultLocale: "zh-CN" as const,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contact: {
    address: "广东省深圳市福田区深南大道XXXX号XX大厦XX层",
    phone: "0755-8888 8888",
    fax: "0755-8888 8889",
    email: "info@szah-chamber.org",
    zip: "518000",
    workHours: "周一至周五 9:00—18:00",
  },
  social: {
    wechat: "深圳市安化商会",
  },
  icp: null as string | null,
  foundedYear: 2015,
  stats: {
    members: 280,
    events: 120,
    partners: 45,
  },
} as const;
