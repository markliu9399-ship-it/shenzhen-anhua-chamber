import type { CollectionConfig } from "payload";
import { lexicalEditor } from "@payloadcms/richtext-lexical";

export const articleCategories = [
  { label: "商会动态", value: "dongtai" },
  { label: "通知公告", value: "gonggao" },
  { label: "党建动态", value: "dangjian" },
  { label: "媒体报道", value: "meiti" },
] as const;

export type ArticleCategory = (typeof articleCategories)[number]["value"];

export const Articles: CollectionConfig = {
  slug: "articles",
  labels: {
    singular: "新闻",
    plural: "新闻管理",
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "status", "publishedAt"],
    group: "内容管理",
  },
  access: {
    read: ({ req }) => {
      if (req.user) return true;
      return {
        status: {
          equals: "published",
        },
      };
    },
  },
  fields: [
    {
      name: "title",
      type: "text",
      label: "标题",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      label: "URL 别名",
      required: true,
      unique: true,
      admin: {
        description: "英文或拼音，如 2026-council-meeting",
      },
    },
    {
      name: "category",
      type: "select",
      label: "分类",
      required: true,
      options: [...articleCategories],
      defaultValue: "dongtai",
    },
    {
      name: "summary",
      type: "textarea",
      label: "摘要",
    },
    {
      name: "cover",
      type: "upload",
      label: "封面图",
      relationTo: "media",
    },
    {
      name: "content",
      type: "richText",
      label: "正文",
      required: true,
      editor: lexicalEditor(),
    },
    {
      name: "status",
      type: "select",
      label: "发布状态",
      options: [
        { label: "草稿", value: "draft" },
        { label: "已发布", value: "published" },
      ],
      defaultValue: "draft",
      required: true,
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "isTop",
      type: "checkbox",
      label: "置顶",
      defaultValue: false,
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "publishedAt",
      type: "date",
      label: "发布时间",
      admin: {
        position: "sidebar",
        date: {
          pickerAppearance: "dayAndTime",
        },
      },
    },
  ],
  hooks: {
    beforeChange: [
      ({ data, operation }) => {
        if (data?.status === "published" && !data?.publishedAt) {
          data.publishedAt = new Date().toISOString();
        }
        if (operation === "create" && !data?.publishedAt) {
          data.publishedAt = new Date().toISOString();
        }
        return data;
      },
    ],
  },
};
