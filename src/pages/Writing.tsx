import {useRef, useState} from "react";
import {usePostStore} from "../store/postStore.ts";
import {useDocumentTitle} from "../lib/useDocumentTitle.ts";
import {pageTitle} from "../lib/site.ts";
import PostCard from "../components/PostCard.tsx";
import CategoryFilter from "../components/CategoryFilter.tsx";
import Sidebar from "../components/Sidebar.tsx";
import {eyebrow as eyebrowClass} from "../lib/styles.ts";

type WritingProps = {
    initialCategory?: string;   // 二期 /research 预设分类复用本页
    eyebrow?: string;
};

/**
 * 文章列表页：分类筛选 + 标签筛选 + 侧栏。
 * 分类与标签互斥（选分类清标签，选标签重置分类为全部），同模板行为。
 */
function Writing({initialCategory = "全部", eyebrow = "WRITING"}: WritingProps) {
    useDocumentTitle(pageTitle("文章"));
    const posts = usePostStore(state => state.posts);
    const categories = usePostStore(state => state.categories);
    const tagCounts = usePostStore(state => state.tagCounts);
    const [category, setCategory] = useState(initialCategory);
    const [tag, setTag] = useState<string | null>(null);
    const sectionRef = useRef<HTMLElement>(null);

    const shownPosts = posts.filter(post =>
        (category === "全部" || post.category === category) &&
        (!tag || post.tags.includes(tag))
    );
    const heading = tag ? `${tag} · 相关笔记` : category === "全部" ? "全部文章" : category;

    const selectCategory = (next: string) => { setCategory(next); setTag(null); };
    const selectTopic = (nextTag: string) => {
        setTag(nextTag);
        setCategory("全部");
        // 移动端侧栏在列表下方，选标签后把列表滚回视野（同模板）；尊重减少动效偏好
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        sectionRef.current?.scrollIntoView({behavior: reduceMotion ? "auto" : "smooth", block: "start"});
    };

    return (
        <main className="min-h-[calc(100vh_-_190px)]">
            <section className="grid grid-cols-[minmax(0,1fr)_270px] gap-[60px] pt-[60px] pb-[58px]
                     laptop:gap-[40px]
                     tablet:grid-cols-[minmax(0,1fr)_230px] tablet:gap-[28px]
                     mobile:grid-cols-[1fr] mobile:gap-[30px] mobile:pt-[35px] mobile:pb-[36px]"
                     ref={sectionRef}>
                <div>
                    {/*heading栏*/}
                    <div className="mb-[26px] flex [align-items:end] justify-between mobile:mb-[20px]">
                        <div>
                            <span className={`${eyebrowClass} text-[9px] text-muted tablet:text-[8px]`}>{eyebrow}</span>
                            <h1 className="mt-[10px] font-serif text-[36px] font-medium tracking-[1px] mobile:text-[28px]">{heading}</h1>
                        </div>
                        <span className="pb-[5px] text-[10px] text-muted" aria-live="polite">{String(shownPosts.length).padStart(2, "0")} 篇记录</span>
                    </div>
                    {/* 标签筛选生效时分类按钮均不高亮（active=""），避免「全部」误报选中 */}
                    <CategoryFilter categories={categories} total={posts.length} active={tag ? "" : category} onSelect={selectCategory}/>
                    {/*文章栏列表*/}
                    <div>
                        {shownPosts.map(post => <PostCard key={post.slug} post={post}/>)}
                    </div>
                    {shownPosts.length === 0 && <div className="px-[10px] py-[60px] text-center text-muted leading-[2]">这片花园还没有这类笔记。试试其他关键词吧。</div>}
                </div>
                <Sidebar topics={tagCounts.slice(0, 4)} activeTag={tag} onTopic={selectTopic}/>
            </section>
        </main>
    );
}

export default Writing;
