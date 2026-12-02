import {Link, useLocation} from "react-router-dom";
import {NAV_ITEMS, isNavActive} from "../lib/nav.ts";
import {SITE_NAME} from "../lib/site.ts";
import ThemeToggle from "./ThemeToggle.tsx";

/** 顶部导航：品牌 + 主导航（active 高亮）+ 主题切换。搜索按钮二期再加。 */
function Header() {
    const {pathname} = useLocation();
    return (
        <header className="flex h-[106px] items-center justify-between border-b border-b-line mobile:relative mobile:h-[115px] mobile:items-start mobile:pt-[23px]">
            <Link className="flex items-center gap-[12px] font-serif text-[23px] font-semibold tracking-[1px] tablet:text-[20px] mobile:gap-[9px]" to="/" aria-label={`${SITE_NAME} 首页`}>
                <span className="grid size-[36px] place-items-center rounded-[4px] bg-green text-[#f6f5e8] dark:bg-[#57734d] mobile:size-[30px]">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[20px] mobile:size-[17px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M7 17 C5.5 12 11 5.5 19 5 C18.5 13 12 18.5 7 17 Z" fill="currentColor" fillOpacity="0.16"/>
                        <path d="M5 19 Q9.5 14.2 14.5 9.5"/>
                    </svg>
                </span>
                <span>{SITE_NAME}</span>
            </Link>
            <nav aria-label="主导航" className="ml-[70px] flex items-center gap-[32px] self-stretch laptop:ml-0 laptop:gap-[25px] tablet:gap-[19px] mobile:absolute mobile:bottom-[19px] mobile:left-0 mobile:w-full mobile:justify-between mobile:gap-0">
                {NAV_ITEMS.map(item => {
                    const active = isNavActive(item, pathname);
                    return (
                        <Link
                            key={item.to}
                            to={item.to}
                            className={`relative text-[13px] transition-[color] duration-200 hover:text-green mobile:text-[12px] 
                                ${active ? "text-green after:absolute after:bottom-[-13px] after:left-[calc(50%_-_2px)] after:size-[4px] after:rounded-[50%] after:bg-green after:content-[''] mobile:after:bottom-[-8px]" : "text-[#70776e]"}`}
                            aria-current={active ? "page" : undefined}
                        >
                            {item.label}
                        </Link>
                    );
                })}
            </nav>
            <div className="flex items-center gap-[17px] mobile:gap-[7px]">
                <ThemeToggle/>
            </div>
        </header>
    );
}

export default Header;