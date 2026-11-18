// 文章数据类型与纯函数派生。数据源已切换到后端 API（见 store/postStore.ts）：
// 字段级派生（title/excerpt/minutes/tags/art 等）由后端导入器负责（parity 移植自原 TS 管线），
// 此处仅保留列表级派生（排序/categories/tagCounts）与查找，吸收 localeCompare collation 差异。

// 文章插画类型；用 as const + union，不用 enum（erasableSyntaxOnly）
export const POST_ART_TYPES = ["network", "graph", "code", "leaf", "stack"] as const;
export type PostArtType = typeof POST_ART_TYPES[number];

export type Post = {
    slug: string;        // URL 标识，取自文件名（react-props.md → react-props）
    title: string;       // 标题
    date: string;        // ISO YYYY-MM-DD：排序与 <time dateTime> 依赖它，显示时转点号
    excerpt: string;     // 列表摘要
    content: string;     // Markdown 正文原文，交给 Markdown 组件渲染
    category: string;    // 分类，驱动列表筛选与详情 eyebrow
    tags: string[];      // 标签，驱动卡片/侧栏主题/详情 meta
    minutes: number;     // 阅读时长（分钟）
    pinned: boolean;     // 精选：排序置顶 + 卡片「精选」徽章
    art: PostArtType;    // 卡片插画类型，决定 PostArt 渲染哪种 SVG
};

/**
 * 将 ISO 日期转为模板的点号显示格式。
 * @param isoDate ISO 日期字符串，如 "2026-11-04"
 * @returns 点号日期，如 "2026.11.04"
 */
export function formatDate(isoDate: string): string {
    return isoDate.replace(/-/g, ".");
}

/**
 * 全序排序：精选置顶 → 日期倒序 → slug 升序（slug 唯一，结果确定）。
 * @param list 文章数组
 * @returns 排序后的新数组（不改原数组）
 */
export function sortPosts(list: Post[]): Post[] {
    return [...list].sort((a, b) =>
        Number(b.pinned) - Number(a.pinned) ||
        b.date.localeCompare(a.date) ||
        a.slug.localeCompare(b.slug));
}

/**
 * 分类去重 + 计数，按数组出现顺序（Map 插入序）。
 * @param list 排序后的文章数组
 * @returns 分类计数列表（供列表筛选按钮）
 */
export function deriveCategories(list: Post[]): {name: string; count: number}[] {
    const countByCategory = new Map<string, number>();
    for (const post of list)
        countByCategory.set(post.category, (countByCategory.get(post.category) ?? 0) + 1);
    return [...countByCategory.entries()].map(([name, count]) => ({name, count}));
}

/**
 * 标签计数：计数降序，同计数按标签排序（localeCompare 破平，依赖浏览器 locale）。
 * @param list 文章数组
 * @returns 标签计数列表（侧栏取前 4、首页取前 3）
 */
export function deriveTagCounts(list: Post[]): {tag: string; count: number}[] {
    const countByTag = new Map<string, number>();
    for (const post of list) for (const tag of post.tags) countByTag.set(tag, (countByTag.get(tag) ?? 0) + 1);
    return [...countByTag.entries()]
        .map(([tag, count]) => ({tag, count}))
        .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

/**
 * 按 slug 查找文章。
 * @param list 文章数组
 * @param slug 文章 slug；路由参数可能为 undefined
 * @returns 匹配的文章；未找到返回 undefined
 */
export function getPost(list: Post[], slug: string | undefined): Post | undefined {
    return list.find(post => post.slug === slug);
}

/**
 * 取某篇文章的上一篇/下一篇（在完整排序数组上取，不受列表筛选影响）。
 * @param list 完整排序文章数组
 * @param slug 当前文章 slug
 * @returns prev 为前一篇（较新），next 为后一篇；首尾对应项为 undefined；slug 不存在时返回空对象
 */
export function getAdjacent(list: Post[], slug: string): {prev?: Post; next?: Post} {
    const index = list.findIndex(post => post.slug === slug);
    if (index === -1) return {};
    return {prev: list[index - 1], next: list[index + 1]};
}
