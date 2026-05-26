export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const mainNavigation: NavItem[] = [
  { label: "首页", href: "/" },
  {
    label: "商会概况",
    href: "/about",
    children: [
      { label: "商会简介", href: "/about" },
      { label: "组织架构", href: "/about/organization" },
      { label: "领导风采", href: "/about/leadership" },
      { label: "荣誉资质", href: "/about/honors" },
    ],
  },
  {
    label: "新闻动态",
    href: "/news",
    children: [
      { label: "商会动态", href: "/news" },
      { label: "通知公告", href: "/news/gonggao" },
      { label: "党建动态", href: "/news/dangjian" },
    ],
  },
  {
    label: "会员服务",
    href: "/service/join",
    children: [
      { label: "入会指南", href: "/service/join" },
      { label: "会员风采", href: "/service/members" },
      { label: "在线申请", href: "/service/apply" },
    ],
  },
  { label: "资源对接", href: "/resource" },
  { label: "联系我们", href: "/contact" },
];

export const quickLinks = [
  { label: "入会申请", href: "/service/apply", icon: "apply" },
  { label: "通知公告", href: "/news/gonggao", icon: "notice" },
  { label: "商会动态", href: "/news", icon: "news" },
  { label: "党建动态", href: "/news/dangjian", icon: "party" },
  { label: "会员风采", href: "/service/members", icon: "members" },
  { label: "商会活动", href: "/events", icon: "events" },
  { label: "资源对接", href: "/resource", icon: "resource" },
  { label: "联系我们", href: "/contact", icon: "contact" },
] as const;

export const footerLinks = [
  {
    title: "商会概况",
    links: [
      { label: "商会简介", href: "/about" },
      { label: "组织架构", href: "/about/organization" },
      { label: "领导风采", href: "/about/leadership" },
    ],
  },
  {
    title: "新闻动态",
    links: [
      { label: "商会动态", href: "/news" },
      { label: "通知公告", href: "/news/gonggao" },
      { label: "党建动态", href: "/news/dangjian" },
    ],
  },
  {
    title: "会员服务",
    links: [
      { label: "入会指南", href: "/service/join" },
      { label: "会员风采", href: "/service/members" },
      { label: "在线申请", href: "/service/apply" },
    ],
  },
] as const;
