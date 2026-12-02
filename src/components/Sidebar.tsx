type SidebarProps = {
    topics: {tag: string; count: number}[];
    activeTag: string | null;
    onTopic: (tag: string) => void;
};

/** 列表侧栏：关于卡片与主题筛选。 */
function Sidebar({topics, activeTag, onTopic}: SidebarProps) {
    return (
        <aside className="pt-[2px] mobile:grid mobile:grid-cols-[1fr_1fr] mobile:gap-[20px]">
            {/*<div className="rounded-[5px] border border-[#e2e7da] bg-[#eff2e9] px-[23px] py-[25px] dark:border-[#384634] dark:bg-[#283629] tablet:px-[17px] tablet:py-[22px] mobile:px-[14px] mobile:py-[17px]">*/}
            {/*    <div className="flex items-center justify-between">*/}
            {/*        <span className="font-serif text-[20px] mobile:text-[17px]">你好，探索者。</span>*/}
            {/*        <span className="text-[34px] text-[#8c9f75] mobile:text-[25px]">✳</span>*/}
            {/*    </div>*/}
            {/*    <p className="mt-[15px] text-[11px] leading-[2.1] text-[#7b8573] dark:text-[#a5b09b] mobile:text-[10px]">写代码，也读论文。<br/>相信好的理解来自亲手实践，<br/>好的想法值得被记录。</p>*/}
            {/*</div>*/}
            <div className="mt-[31px] mobile:mt-[5px]" role="group" aria-label="按标签筛选">
                <h3 className="mb-[12px] text-[12px] font-medium mobile:text-[11px]">探索中的主题</h3>
                {topics.map(topic => (
                    <button key={topic.tag} aria-pressed={activeTag === topic.tag} onClick={() => onTopic(topic.tag)} className="flex w-full justify-between border-b border-b-line py-[12px] text-[11px] text-[#7b8474] hover:text-green mobile:text-[10px]">
                        {topic.tag} <span className="[font-family:monospace] text-[10px] text-[#a0a895]">{String(topic.count).padStart(2, "0")}</span>
                    </button>
                ))}
            </div>
        </aside>
    );
}

export default Sidebar;