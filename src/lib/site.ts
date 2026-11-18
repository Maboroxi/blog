// 站点名称与标题（移植自模板，文案改为真实站点）。
export const SITE_NAME = "未完 · Notes";
export const SITE_TITLE = "未完 · Notes — 在探索中，慢慢生长。";

// 文章页标题后缀（模板用「标题 · 未完 Notes」）
const TITLE_SUFFIX = "未完 Notes";

/**
 * 生成 document.title：传入文章标题时用「标题 · 未完 Notes」，否则用站点全称。
 * @param title 可选的文章标题
 * @returns 页面标题
 */
export function pageTitle(title?: string): string {
    return title ? `${title} · ${TITLE_SUFFIX}` : SITE_TITLE;
}
