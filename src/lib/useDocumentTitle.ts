import {useEffect} from "react";

/**
 * 设置 document.title。路由切换时由下一个页面覆盖，无需卸载还原。
 * @param title 页面标题；传 undefined 时不修改（交由其它组件设置，如 404 标题由 NotFound 负责）
 */
export function useDocumentTitle(title: string | undefined): void {
    useEffect(() => {
        if (title !== undefined) document.title = title;
    }, [title]);
}
