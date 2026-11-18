import {useEffect, useRef} from "react";
import {Link, useParams} from "react-router-dom";
import {getPost, getAdjacent, formatDate} from "../lib/posts.ts";
import {usePostStore} from "../store/postStore.ts";
import {useDocumentTitle} from "../lib/useDocumentTitle.ts";
import {pageTitle} from "../lib/site.ts";
import Markdown from "../components/Markdown.tsx";
import ArticlePagination from "../components/ArticlePagination.tsx";
import NotFound from "./NotFound.tsx";
import {eyebrow, liveDot, articlePage, articleWrap, articleBack, articleH1, articleSummary} from "../lib/styles.ts";

/** 文章详情页：标题/摘要/meta + Markdown 正文 + 签名 + 上一篇/下一篇。缺失文章渲染 NotFound。 */
function PostDetail() {
    const {slug} = useParams();
    const posts = usePostStore(state => state.posts);
    const post = getPost(posts, slug);
    const headingRef = useRef<HTMLHeadingElement>(null);

    // 缺失文章时不写标题，交由 NotFound 独占 404 标题，避免父子重复写入
    useDocumentTitle(post ? pageTitle(post.title) : undefined);

    useEffect(() => {
        // 切换文章时把焦点移到标题，便于键盘/读屏用户定位（不滚动）
        headingRef.current?.focus({preventScroll: true});
    }, [slug]);

    if (!post) {
        return <NotFound/>;
    }

    const {prev, next} = getAdjacent(posts, post.slug);
    return (
        <main className={articlePage}>
            <div className={articleWrap}>
                <Link className={articleBack} to="/writing">← 返回文章列表</Link>
                <article aria-labelledby="articleTitle">
                    <div className="border-b border-b-line pb-[28px] mb-[30px] mobile:pb-[23px] mobile:mb-[24px]">
                        <span className={`${eyebrow} text-[10px] text-green tablet:text-[8px]`}>{post.category} / NOTES</span>
                        <h1 id="articleTitle" ref={headingRef} tabIndex={-1} className={articleH1}>{post.title}</h1>
                        <p className={articleSummary}>{post.excerpt}</p>
                        <div className="flex flex-wrap gap-[12px] text-[11px] leading-[1.8] text-muted [overflow-wrap:anywhere] mobile:gap-[8px] mobile:text-[10px]">
                            {post.date && <><time dateTime={post.date}>{formatDate(post.date)}</time><span>·</span></>}
                            <span>{post.minutes} 分钟阅读</span>
                            {post.tags.length > 0 && <><span>·</span><span>{post.tags.join(" / ")}</span></>}
                        </div>
                    </div>
                    <div className="text-[16px] leading-[2.05] text-ink [overflow-wrap:anywhere]">
                        <Markdown>{post.content}</Markdown>
                    </div>
                    <div className="flex items-center gap-[10px] border-t border-t-line pt-[25px] mt-[45px] text-[11px] leading-[1.9] text-muted mobile:text-[10px]"><span className={liveDot}></span> 未完 / NOTES · 把想法留在这里，让它继续生长。</div>
                </article>
                <ArticlePagination prev={prev} next={next}/>
            </div>
        </main>
    );
}

export default PostDetail;
