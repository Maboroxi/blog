// 站点名称与标题。
export const SITE_NAME = "Notes";
export const SITE_TITLE = `${SITE_NAME} — 在探索中，慢慢生长。`;

// 子页面与文章页标题后缀（如「标题 · Notes」）
const TITLE_SUFFIX = SITE_NAME;

/**
 * 生成 document.title：传入页面或文章标题时用「标题 · Notes」，否则用站点全称。
 * @param title 可选的页面或文章标题
 * @returns 页面标题
 */
export function pageTitle(title?: string): string {
    return title ? `${title} · ${TITLE_SUFFIX}` : SITE_TITLE;
}
