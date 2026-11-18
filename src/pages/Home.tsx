import {Fragment} from "react";
import {Link} from "react-router-dom";
import HeroArt from "../components/HeroArt.tsx";
import {usePostStore} from "../store/postStore.ts";
import {useDocumentTitle} from "../lib/useDocumentTitle.ts";
import {SITE_TITLE} from "../lib/site.ts";
import {eyebrow, liveDot} from "../lib/styles.ts";

/** 首页：hero 开场 + 植物插画 + NOW 状态栏。文章列表移至 /writing（Step 6）。 */
function Home() {
    useDocumentTitle(SITE_TITLE);
    const tagCounts = usePostStore(state => state.tagCounts);
    const topics = tagCounts.slice(0, 3);
    return (
        <main className="flex min-h-[calc(100svh_-_106px)] flex-col mobile:min-h-[calc(100svh_-_115px)]">
            <section className="grid min-h-[520px] flex-1 grid-cols-[1.1fr_1fr] items-center gap-[40px] pt-[55px] pb-[44px] wide:min-h-[560px] tablet:min-h-[470px] tablet:gap-0 mobile:flex mobile:flex-col mobile:items-stretch mobile:gap-[10px] mobile:pt-[40px] mobile:pb-[25px]">
                <div>
                    <div className={`${eyebrow} text-[10px] text-green tablet:text-[8px]`}><span className={liveDot}></span> A DIGITAL GARDEN, ALWAYS GROWING</div>
                    <h1 className="mt-[23px] mb-[20px] font-serif text-[62px] font-medium leading-[1.38] tracking-[3px] wide:text-[68px] laptop:text-[56px] tablet:text-[48px] mobile:text-[49px]">在探索中，<br/>慢慢<span className="relative text-green">生长
                        <svg viewBox="0 0 190 15" preserveAspectRatio="none" aria-hidden="true" className="absolute bottom-[-8px] left-0 h-[12px] w-full fill-none stroke-[#b2bf98] stroke-2">
                            <path d="M2 9 Q70 -2 188 7 M20 14 Q100 5 172 12"/></svg>
                    </span>。
                    </h1>
                    <p className="my-[1em] text-[14px] leading-[2.1] text-[#747d71] dark:text-[#a5b09b] mobile:text-[12px]">你好，欢迎来到我的数字花园。<br/>在这里记录代码、论文，以及那些尚未完成的思考。
                    </p>
                    <div className="mt-[29px] flex items-center gap-[30px] mobile:mt-[24px] mobile:gap-[25px]">
                        <Link className="inline-flex items-center gap-[35px] rounded-[4px] bg-green px-[22px] py-[13px] text-[12px] text-white hover:bg-[#496c56] dark:bg-[#57734d] mobile:px-[19px] mobile:py-[12px]" to="/writing">开始阅读 <span>↗</span></Link>
                    </div>
                    <div className="mt-[30px] flex items-center gap-[12px] text-[10px] text-muted tablet:gap-[7px] tablet:text-[9px] mobile:mt-[23px]">
                        <span className="mr-[5px] text-[10px] tablet:hidden mobile:inline">关注的方向</span>
                        {topics.map((topic, index) => (
                            <Fragment key={topic.tag}>
                                {index > 0 && <i className="not-italic text-[#aab3a0]">·</i>}
                                <span>{topic.tag}</span>
                            </Fragment>
                        ))}
                    </div>
                </div>
                <HeroArt/>
            </section>
            <div className="flex items-center gap-[22px] border-y border-y-line py-[17px] text-[11px] mobile:flex-wrap mobile:gap-[12px] mobile:text-[9px]">
                <span className="flex items-center gap-[10px] tracking-[1px] text-green"><span className={liveDot}></span> NOW / 此刻</span>
                <p className="border-l border-l-line pl-[22px] text-[#747c70] mobile:pl-[12px]">正在学习 React：组件、props 与状态</p>
                <span className="ml-auto text-[#90978a] mobile:hidden">保持好奇，持续构建 <span className="ml-[17px]">↗</span></span>
            </div>
        </main>
    );
}

export default Home;