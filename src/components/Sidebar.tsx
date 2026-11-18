import {eyebrow} from "../lib/styles.ts";

type SidebarProps = {
    topics: {tag: string; count: number}[];
    activeTag: string | null;
    onTopic: (tag: string) => void;
};

/**
 * 列表侧栏：关于卡片 + 探索中的主题（点击按标签筛选）+ 阅读寄语。
 * 「更多关于我」链接二期再加。
 */
function Sidebar({topics, activeTag, onTopic}: SidebarProps) {
    const miniTag = "text-[9px] border border-[#d9e0cf] rounded-[3px] px-[7px] py-[4px] text-[#7a886e] mobile:text-[8px] mobile:px-[3px] mobile:py-[3px]";
    return (
        <aside className="pt-[2px] mobile:grid mobile:grid-cols-[1fr_1fr] mobile:gap-[20px]">
            <div className="rounded-[5px] border border-[#e2e7da] bg-[#eff2e9] px-[23px] py-[25px] dark:border-[#384634] dark:bg-[#283629] tablet:px-[17px] tablet:py-[22px] mobile:px-[14px] mobile:py-[17px]">
                <div className="flex items-center justify-between">
                    <span className="font-serif text-[20px] mobile:text-[17px]">你好，探索者。</span>
                    <span className="text-[34px] text-[#8c9f75] mobile:text-[25px]">✳</span>
                </div>
                <p className="my-[15px] text-[11px] leading-[2.1] text-[#7b8573] dark:text-[#a5b09b] mobile:text-[10px]">写代码，也读论文。<br/>相信好的理解来自亲手实践，<br/>好的想法值得被记录。</p>
                <div className="mb-0 flex gap-[7px] mobile:gap-[4px]"><span className={miniTag}>开发者</span><span className={miniTag}>终身学习者</span></div>
            </div>
            <div className="mt-[31px] mobile:mt-[5px]" role="group" aria-label="按标签筛选">
                <h3 className="mb-[12px] flex justify-between text-[12px] font-medium mobile:text-[11px]">探索中的主题 <span className="text-[#929d87]">↗</span></h3>
                {topics.map(topic => (
                    <button key={topic.tag} aria-pressed={activeTag === topic.tag} onClick={() => onTopic(topic.tag)} className="flex w-full justify-between border-b border-b-line py-[12px] text-[11px] text-[#7b8474] hover:text-green mobile:text-[10px]">
                        {topic.tag} <span className="[font-family:monospace] text-[10px] text-[#a0a895]">{String(topic.count).padStart(2, "0")}</span>
                    </button>
                ))}
            </div>
            <div className="mt-[38px] px-[8px] mobile:hidden">
                <span className={`${eyebrow} text-[9px] text-muted tablet:text-[8px]`}>A SMALL REMINDER</span>
                <blockquote className="my-[17px] font-serif text-[17px] leading-[1.9] text-[#7b886e]">“把知识连成线，<br/>让想法慢慢长出来。”</blockquote>
                <span className="my-[17px] block h-[1px] w-[22px] bg-[#a4b292]"></span>
                <small className="text-[10px] text-[#a0a791]">写给未来的自己</small>
            </div>
        </aside>
    );
}

export default Sidebar;