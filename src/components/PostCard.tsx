import {Link} from "react-router-dom";
import {formatDate, type Post} from "../lib/posts.ts";
import PostArt from "./PostArt.tsx";

/**
 * 文章列表卡片：整卡可点（单个 Link，无内嵌交互元素）。
 * 含分类/日期/精选徽章、标题、摘要、标签、阅读时长，右侧程序化插画。
 */
function PostCard({post}: {post: Post}) {
    return (
        <Link className="group grid cursor-pointer grid-cols-[1fr_126px] gap-[24px] border-b border-b-line py-[26px] tablet:grid-cols-[1fr_95px] tablet:gap-[15px] mobile:grid-cols-[1fr_90px] mobile:gap-[17px] mobile:py-[22px]" to={`/post/${post.slug}`} aria-label={`阅读：${post.title}`}>
            <div>
                <div className="flex items-center gap-[9px] text-[9px] text-muted mobile:gap-[6px] mobile:text-[8px]">
                    <span className="text-[9px] text-green">{post.category}</span>
                    {post.date && <><span>·</span><time dateTime={post.date}>{formatDate(post.date)}</time></>}
                    {post.pinned && <span className="rounded-[2px] bg-[#edeadf] px-[6px] py-[2px] text-[9px] text-[#9a8a60]">精选</span>}
                </div>
                <h3 className="mt-[8px] mb-[7px] font-serif text-[18px] font-semibold leading-[1.6] transition-[color] duration-200 group-hover:text-green tablet:text-[16px] mobile:my-[7px]">{post.title}</h3>
                <p className="mb-[11px] text-[11px] leading-[1.8] text-[#858b7f] mobile:text-[10px] mobile:leading-[1.7] mobile:line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center gap-[12px] text-[9px] text-[#92998c] mobile:gap-[7px] mobile:text-[8px]">
                    {post.tags.map(tag => <span key={tag} className="text-[#83917b]"># {tag}</span>)}
                    {post.tags.length > 0 && <span>·</span>}
                    <span>{post.minutes} 分钟阅读</span>
                </div>
            </div>
            <div className="h-[109px] w-[126px] self-center overflow-hidden rounded-[5px] border border-[#dfe5d8] bg-[#edf1e8] transition-[transform] duration-300 group-hover:[transform:translateY(-3px)] dark:opacity-75 tablet:h-[95px] tablet:w-[95px] mobile:h-[90px] mobile:w-[90px]"><PostArt type={post.art}/></div>
        </Link>
    );
}

export default PostCard;