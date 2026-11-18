import {Link, useLocation} from "react-router-dom";
import {NAV_ITEMS, isNavActive} from "../lib/nav.ts";
import ThemeToggle from "./ThemeToggle.tsx";

/** 顶部导航：品牌 + 主导航（active 高亮）+ 主题切换。搜索按钮二期再加。 */
function Header() {
    const {pathname} = useLocation();
    return (
        <header className="flex h-[106px] items-center justify-between border-b border-b-line mobile:relative mobile:h-[115px] mobile:items-start mobile:pt-[23px]">
            <Link className="flex items-center gap-[12px] font-serif text-[23px] font-semibold tracking-[1px] tablet:text-[20px] mobile:gap-[9px]" to="/" aria-label="未完首页">
                <span className="grid h-[39px] w-[36px] place-items-center rounded-[3px] bg-green text-[25px] text-[#f6f5e8] mobile:h-[30px] mobile:w-[29px] mobile:text-[21px]">未</span>
                <span>未完<span className="mx-[6px] text-[17px] font-normal text-[#a7ada2]"> / </span><small className="font-['DM_Sans',sans-serif] text-[12px] font-normal tracking-[2px] tablet:hidden mobile:inline mobile:text-[9px]">NOTES</small></span>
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