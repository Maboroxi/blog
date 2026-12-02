import {Link} from "react-router-dom";
import {SITE_NAME} from "../lib/site.ts";

/** 页脚：站点名称与版权信息。首页由 Layout 隐藏。 */
function Footer() {
    return (
        <footer className="flex items-center justify-between border-t border-t-line pt-[27px] pb-[32px] text-[10px] text-muted mobile:flex-wrap mobile:gap-[15px] mobile:py-[25px]">
            <Link to="/" className="font-serif text-[17px] text-ink">{SITE_NAME}</Link>
            <span>© 2026</span>
        </footer>
    );
}

export default Footer;