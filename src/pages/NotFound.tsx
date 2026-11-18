import {useEffect, useRef} from "react";
import {Link} from "react-router-dom";
import {useDocumentTitle} from "../lib/useDocumentTitle.ts";
import {pageTitle} from "../lib/site.ts";
import {articlePage, articleWrap, articleBack, articleH1, articleSummary} from "../lib/styles.ts";

/** 404：未知路由与缺失文章共用。提供 main 地标、标题、返回链接，并设置页面标题。 */
function NotFound() {
    useDocumentTitle(pageTitle("页面未找到"));
    const headingRef = useRef<HTMLHeadingElement>(null);
    useEffect(() => {
        headingRef.current?.focus({preventScroll: true});
    }, []);
    return (
        <main className={articlePage}>
            <div className={articleWrap}>
                <Link className={articleBack} to="/writing">← 返回文章列表</Link>
                <h1 ref={headingRef} tabIndex={-1} className={articleH1}>这篇笔记暂时不在花园里。</h1>
                <p className={articleSummary}>链接可能有误，回到文章列表继续探索吧。</p>
            </div>
        </main>
    );
}

export default NotFound;