const categoryLabels: Record<string, string> = {
  dongtai: "商会动态",
  gonggao: "通知公告",
  dangjian: "党建动态",
  meiti: "媒体报道",
};

export function getCategoryLabel(category: string): string {
  return categoryLabels[category] ?? category;
}
