// 复用工具类串：原子样式的唯一替代（无 CSS 文件）。尺寸/颜色留在使用处，
// 以便 eyebrow/muted 等按变体分支，而非堆叠同属性工具类（生成 stylesheet 序决定胜负）。

// 状态圆点（原 .live-dot）：6×6 圆形 + 静态光晕；恒定色，不随主题翻转。
// 用 rounded-[50%] 与 [box-shadow:…] 任意属性：rounded-full/shadow-* 的计算值（infinity px、多层阴影）与原 CSS 不同。
export const liveDot = "inline-block size-[6px] shrink-0 rounded-[50%] bg-[#78966b] [box-shadow:0_0_0_4px_#78966b0d]";

// eyebrow 基串（原 .eyebrow 的布局/字重/字距）；字号与颜色在使用处给：
//   green：text-[10px] text-green tablet:text-[8px]
//   muted：text-[9px] text-muted tablet:text-[8px]（@900 .eyebrow 8px 源码序胜过 .muted 9px）
export const eyebrow = "flex items-center gap-[9px] font-medium tracking-[1.8px] tablet:tracking-[1.3px]";

// 详情页 / 404 共享串（原 PostDetail.css；NotFound 曾交叉 import 该文件，现以常量替代）。
export const articlePage = "min-h-[calc(100vh_-_190px)]";
export const articleWrap = "mx-auto max-w-[760px] pt-[39px] pb-[70px] mobile:pt-[22px] mobile:pb-[45px]";
export const articleBack = "inline-flex items-center py-[8px] mb-[39px] text-[12px] text-muted transition-[color] duration-200 hover:text-green mobile:mb-[26px] mobile:text-[11px]";
export const articleH1 = "font-serif text-[38px] font-semibold leading-[1.55] tracking-[0.5px] mt-[17px] mb-[19px] [overflow-wrap:anywhere] focus:outline-none mobile:text-[28px] mobile:leading-[1.6] mobile:mt-[14px]";
export const articleSummary = "text-[15px] leading-[2] text-muted mb-[24px] [overflow-wrap:anywhere] mobile:text-[13px] mobile:mb-[18px]";