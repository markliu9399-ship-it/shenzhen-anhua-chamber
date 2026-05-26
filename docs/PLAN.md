# 深圳市安化商会官方网站 — 产品与架构规划

> 文档版本：v1.1（已确认决策）  
> 当前阶段：**视觉与页面框架**（静态数据，未接入 Payload CMS）

---

## 已确认决策

| 项 | 决策 |
|----|------|
| 党建园地 | 不独立栏目，合并至「新闻动态」，分类 `dangjian` |
| 语言 | 先仅中文版，后期扩展英文 |
| CMS | Payload + PostgreSQL（后期接入） |
| 会员 | 展示型，无登录系统 |
| 备案 | 本地开发，备案号上线后填入 CMS |

---

## 一、网站整体结构

### 一级导航（6 项）

1. 首页  
2. 商会概况（简介、组织架构、领导风采、荣誉资质）  
3. 新闻动态（商会动态、通知公告、党建动态、媒体报道）  
4. 会员服务（入会指南、会员风采、在线申请）  
5. 资源对接（招商、合作、活动、供需）  
6. 联系我们  

### 全局元素

- 顶栏：Logo、站名、搜索入口、无障碍（预留）  
- 主导航：PC 横栏 / 移动抽屉  
- 面包屑：二级及以下  
- 页脚：主办信息、联系方式、友链、备案（可空）、微信公众号  

---

## 二、页面规划

| 路径 | 页面 | 优先级 |
|------|------|--------|
| `/` | 首页 | P0 ✅ 框架中 |
| `/about` | 商会简介 | P0 |
| `/about/organization` | 组织架构 | P0 |
| `/about/leadership` | 领导风采 | P1 |
| `/about/honors` | 荣誉资质 | P2 |
| `/news` | 新闻中心 | P0 |
| `/news/gonggao` | 通知公告 | P0 |
| `/news/dangjian` | 党建动态 | P0 |
| `/news/[slug]` | 文章详情 | P0 |
| `/service/join` | 入会指南 | P0 |
| `/service/members` | 会员风采 | P1 |
| `/service/apply` | 在线申请 | P1 |
| `/resource` | 资源对接 | P1 |
| `/events` | 活动列表 | P1 |
| `/events/[slug]` | 活动详情 | P2 |
| `/contact` | 联系我们 | P0 |
| `/search` | 全站搜索 | P1 |
| `/privacy` | 隐私政策 | P2 |

---

## 三、首页模块

1. 顶部导航（顶栏 + 主导航）  
2. Hero Banner（轮播 + 要闻侧栏）  
3. 快捷入口（可选）  
4. 通知公告 / 商会动态 双栏  
5. 党建动态条（数据源 `dangjian`）  
6. 商会介绍摘要  
7. 商会活动  
8. 会员企业展示  
9. 联系我们条  
10. Footer  

---

## 四、CMS 后台（后期 Payload）

### Collections

- articles（含 category: dongtai | gonggao | dangjian | meiti）  
- pages、members、leadership、events、resources  
- banners、form-submissions、friend-links、media  

### Globals

- site-settings（含 icp_number 可空）  
- home-config  

### 角色

super_admin / editor / reviewer / operator  

---

## 五、数据库（PostgreSQL，后期）

核心表：users, categories, articles, pages, banners, members, leadership, events, form_submissions, site_settings, media, nav_items, friend_links, audit_logs  

党建内容：`articles.category = 'dangjian'`，无独立 party 表。

---

## 六、API（后期 `/api/v1`）

公众端：home, articles, pages, members, events, banners, search, site-settings, forms POST  

管理端：admin CRUD + auth  

发布触发：`revalidatePath` / `revalidateTag`  

---

## 七、SEO

- `lang="zh-CN"`  
- 每页 title 模板：`{标题} - {分类} - 深圳市安化商会`  
- sitemap.xml、robots.txt、JSON-LD（Organization / Article / Event）  
- 开发环境 noindex，备案后开放收录  

---

## 八、移动端

- 断点：&lt;768 / 768–1024 / &gt;1024  
- 抽屉导航、触控 ≥44px、单栏列表  
- 首页模块移动可折叠次要块  

---

## 九、UI 风格

- 主色 `#0B5CAD` ~ `#1565C0`，背景 `#FFFFFF` / `#F5F7FA`  
- 党建模块点缀红 `#B71C1C`（仅分类，不全站变红）  
- 香槟金 `#C9A227` 少量强调  
- 政务列表：左侧日期块 + 标题  
- 卡片：8px 圆角、浅阴影  

---

## 十、项目目录结构

```
shenzhen-anhua-chamber/
├── app/(site)/           # 公众端
├── components/
│   ├── layout/
│   ├── home/
│   └── ui/
├── config/
├── lib/data/             # 静态 mock（当前阶段）
├── payload/              # 后期
├── docs/PLAN.md
└── public/
```

---

## 实施阶段

| 阶段 | 内容 | 状态 |
|------|------|------|
| P0 | 设计系统 + 布局 + 首页 + 页面框架 + mock 数据 | **进行中** |
| P1 | Payload、表单、会员/新闻列表页 | 待开始 |
| P2 | 活动、搜索、SEO、生产配置 | 待开始 |
| P3 | 英文 i18n、会员门户（可选） | 后期 |

---

## 英文扩展预留

- 路由：日后 `[locale]` 或 `(site-en)`  
- CMS：`articles.locale` 或 duplicate 文档  
- `config/site.ts`：`defaultLocale: 'zh-CN'`  
