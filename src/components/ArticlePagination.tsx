import {Link} from "react-router-dom";
import type {Post} from "../lib/posts.ts";

type ArticlePaginationProps = {
    prev?: Post;
    next?: Post;
};

/** 文章翻页：上一篇（排序中较新）/下一篇（较旧）；缺失项渲染空占位保持两列网格。 */
function ArticlePagination({prev, next}: ArticlePaginationProps) {
    const link = "flex min-w-0 flex-col gap-[10px] leading-[1.7] hover:text-green";
    const title = "font-serif text-[15px] [overflow-wrap:anywhere] mobile:text-[13px]";
    return (
        <nav className="mt-[30px] grid grid-cols-[1fr_1fr] gap-[34px] border-t border-t-line pt-[26px] mobile:gap-[20px]" aria-label="文章翻页">
            {prev ? (
                <Link to={`/post/${prev.slug}`} className={link}>
                    <small className="text-[10px] text-muted">← 上一篇</small>
                    <span className={title}>{prev.title}</span>
                </Link>
            ) : <span className={title}/>}
            {next ? (
                <Link to={`/post/${next.slug}`} className={`${link} text-right`}>
                    <small className="text-[10px] text-muted">下一篇 →</small>
                    <span className={title}>{next.title}</span>
                </Link>
            ) : <span className={title}/>}
        </nav>
    );
}

export default ArticlePagination;