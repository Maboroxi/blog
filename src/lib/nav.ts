export type NavItem = {
    to: string;
    label: string;
    matchPrefixes?: string[];   // 子路由（如详情页）保持父导航高亮
};

// 一期导航：首页 + 文章。二期插槽：研究笔记 / 项目 / 关于。
export const NAV_ITEMS: NavItem[] = [
    {to: "/", label: "首页"},
    {to: "/writing", label: "文章", matchPrefixes: ["/post/"]},
    // 二期：{to: "/research", label: "研究笔记"}, {to: "/projects", label: "项目"}, {to: "/about", label: "关于"}
];

/**
 * 判断导航项在当前路径下是否高亮：精确匹配，或命中任一前缀。
 * @param item 导航项
 * @param pathname 当前路径
 * @returns 是否高亮
 */
export function isNavActive(item: NavItem, pathname: string): boolean {
    // 去掉尾斜杠再比较：/writing/ 与 /writing 视为同一导航项
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
    if (path === item.to) return true;
    return item.matchPrefixes?.some(prefix => path.startsWith(prefix)) ?? false;
}
