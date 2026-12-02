import {useRef, useState} from "react";
import {usePostStore} from "../store/postStore.ts";
import {useDocumentTitle} from "../lib/useDocumentTitle.ts";
import {pageTitle} from "../lib/site.ts";
import PostCard from "../components/PostCard.tsx";
import CategoryFilter from "../components/CategoryFilter.tsx";
import Sidebar from "../components/Sidebar.tsx";

type WritingProps = {
    initialCategory?: string;   // 二期 /research 预设分类复用本页
};

/**
 * 文章列表页：分类筛选 + 标签筛选 + 侧栏。
 * 分类与标签互斥（选分类清标签，选标签重置分类为全部），同模板行为。
 */
function Writing({initialCategory = "全部"}: WritingProps) {
    // 设置当前页的浏览器标签标题
    useDocumentTitle(pageTitle("文章"));

    // 从全局文章 store 读取文章列表、分类统计与标签统计
    const posts = usePostStore(state => state.posts);
    const categories = usePostStore(state => state.categories);
    const tagCounts = usePostStore(state => state.tagCounts);

    // 筛选状态：当前选中的分类（默认「全部」或外部预设）与标签
    const [category, setCategory] = useState(initialCategory);
    const [tag, setTag] = useState<string | null>(null);
    // 列表区域 DOM 引用，用于选中标签后滚动回列表顶部
    const sectionRef = useRef<HTMLElement>(null);

    // 派生数据：按当前分类与标签过滤出要展示的文章
    const shownPosts = posts.filter(post =>
        (category === "全部" || post.category === category) &&
        (!tag || post.tags.includes(tag))
    );
    // 派生数据：根据筛选状态生成顶部主标题（标签优先于分类）
    const heading = tag ? `${tag} · 相关笔记` : category === "全部" ? "全部文章" : category;

    // 分类切换：选中指定分类并清空标签筛选（保持互斥）
    const selectCategory = (next: string) => { setCategory(next); setTag(null); };
    // 标签切换：选中侧栏主题标签并重置分类为「全部」
    const selectTopic = (nextTag: string) => {
        setTag(nextTag);
        setCategory("全部");
        // 移动端侧栏在列表下方，选标签后把列表滚回视野（同模板）；尊重减少动效偏好
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        sectionRef.current?.scrollIntoView({behavior: reduceMotion ? "auto" : "smooth", block: "start"});
    };

    return (
        <main className="min-h-[calc(100vh_-_190px)]">
            {/* 主体两栏布局：左侧文章列表区 + 右侧边栏（移动端单栏堆叠） */}
            <section className="grid grid-cols-[minmax(0,1fr)_270px] gap-[60px] pt-[60px] pb-[58px]
                     laptop:gap-[40px]
                     tablet:grid-cols-[minmax(0,1fr)_230px] tablet:gap-[28px]
                     mobile:grid-cols-[1fr] mobile:gap-[30px] mobile:pt-[35px] mobile:pb-[36px]"
                     ref={sectionRef}>
                <div>
                    {/* 顶部标题栏：动态主标题 + 当前结果篇数（两位补零，变更时无障碍播报） */}
                    <div className="mb-[26px] flex [align-items:end] justify-between mobile:mb-[20px]">
                        <h1 className="font-serif text-[36px] font-medium tracking-[1px] mobile:text-[28px]">{heading}</h1>
                        <span className="pb-[5px] text-[10px] text-muted" aria-live="polite">{String(shownPosts.length).padStart(2, "0")} 篇记录</span>
                    </div>
                    {/* 分类筛选栏：标签筛选生效时分类按钮均不高亮（active=""），避免「全部」误报选中 */}
                    <CategoryFilter categories={categories} total={posts.length} active={tag ? "" : category} onSelect={selectCategory}/>
                    {/* 文章卡片列表：遍历渲染筛选后的文章 */}
                    <div>
                        {shownPosts.map(post => <PostCard key={post.slug} post={post}/>)}
                    </div>
                    {/* 空状态提示：当前筛选条件下无匹配文章时展示 */}
                    {shownPosts.length === 0 && <div className="px-[10px] py-[60px] text-center text-muted leading-[2]">这片花园还没有这类笔记。试试其他关键词吧。</div>}
                </div>
                {/* 右侧边栏：取文章数最多的前 4 个标签作为主题筛选入口 */}
                <Sidebar topics={tagCounts.slice(0, 4)} activeTag={tag} onTopic={selectTopic}/>
            </section>
        </main>
    );
}

export default Writing;
