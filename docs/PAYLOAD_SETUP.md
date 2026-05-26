# Payload CMS 接入说明

## 1. 启动 PostgreSQL

需已安装 **Docker Desktop**，然后执行：

```bash
npm run db:up
```

若 `/admin` 显示 `undefined` 或 “cannot connect to Postgres”，说明数据库未启动，请先完成本步骤。

## 2. 配置环境变量

复制 `.env.example` 为 `.env`：

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/shenzhen_anhua_chamber
PAYLOAD_SECRET=请填写至少32位随机字符串
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```

## 3. 启动项目

```bash
npm run dev
```

`dev` 会自动执行 `generate:importmap`（生成 Lexical 等后台组件映射）。若单独更新集合字段，可手动运行：

```bash
npm run generate:importmap
```

## 4. 管理后台

- 地址：http://localhost:3000/admin
- 首次访问按提示创建管理员账号

## 5. 发布新闻

1. 进入 **媒体库** 上传封面图  
2. 进入 **新闻管理 → 新建**  
3. 填写标题、别名（slug）、分类、摘要、封面、富文本正文  
4. **发布状态** 选「已发布」后保存  

## 6. 前台页面

| 页面 | 路径 |
|------|------|
| 商会动态 | `/news` |
| 通知公告 | `/news/gonggao` |
| 党建动态 | `/news/dangjian` |
| 文章详情 | `/news/[slug]` |

数据库无内容时，前台自动回退到 `lib/data/mock.ts` 静态数据。
