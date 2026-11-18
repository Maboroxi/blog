type CategoryFilterProps = {
    categories: {name: string; count: number}[];
    total: number;
    active: string;
    onSelect: (category: string) => void;
};

/** 分类筛选行：「全部」（带总数）+ 各分类按钮，active 高亮，aria-pressed 表达选中。 */
function CategoryFilter({categories, total, active, onSelect}: CategoryFilterProps) {
    const base = "whitespace-nowrap rounded-[4px] px-[12px] py-[7px] text-[11px] tablet:px-[8px] mobile:px-[9px] mobile:text-[10px]";
    return (
        <div className="flex items-center gap-[6px] border-b border-b-line pb-[21px] mobile:gap-[7px] mobile:pb-[17px]" role="group" aria-label="文章分类">
            <button
                className={`${base} ${active === "全部" ? "bg-soft text-green" : "text-[#7c8378]"}`}
                aria-pressed={active === "全部"}
                onClick={() => onSelect("全部")}
            >
                全部 <small className="ml-[4px] text-[9px]">{String(total).padStart(2, "0")}</small>
            </button>
            {categories.map(category => (
                <button
                    key={category.name}
                    className={`${base} ${active === category.name ? "bg-soft text-green" : "text-[#7c8378]"}`}
                    aria-pressed={active === category.name}
                    onClick={() => onSelect(category.name)}
                >
                    {category.name}
                </button>
            ))}
        </div>
    );
}

export default CategoryFilter;