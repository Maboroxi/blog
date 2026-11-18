import {Link} from "react-router-dom";
import {liveDot} from "../lib/styles.ts";

/** 页脚：品牌 + 版权 + 右侧状态。首页由 Layout 隐藏。 */
function Footer() {
    return (
        <footer className="flex items-center justify-between border-t border-t-line pt-[27px] pb-[32px] text-[10px] text-muted mobile:flex-wrap mobile:gap-[15px] mobile:py-[25px]">
            <Link to="/" className="font-serif text-[17px] text-ink">未完 <span className="ml-[8px] [font-family:sans-serif] text-[9px] tracking-[2px] text-muted">/ NOTES</span></Link>
            <span className="mobile:text-[8px]">© 2026 · 保持好奇，持续生长。</span>
            <span className="flex items-center gap-[12px] mobile:hidden mobile:text-[8px]">个人博客 <span className={liveDot}></span></span>
        </footer>
    );
}

export default Footer;