import type {PostArtType} from "../lib/posts.ts";

// network/graph 共用「中心枢纽 + 辐条 + 节点」画法，仅点阵坐标不同
const NETWORK_POINTS: [number, number][] = [[28, 68], [56, 35], [90, 59], [72, 91], [108, 28], [24, 26]];
const GRAPH_POINTS: [number, number][] = [[25, 30], [63, 25], [100, 38], [37, 80], [85, 88], [66, 58]];
// stack 三层菱形的填充色（自下而上）
const STACK_FILLS = ["#dce5ce", "#c7d6b7", "#b7c9a7"];

/** 网络/图插画：从中心 (63,58) 向各节点连辐条，节点交替大小与配色。 */
function NetworkArt({points}: {points: [number, number][]}) {
    return (
        <>
            {points.map((point, index) => {
                const next = points[(index + 1) % points.length];
                return (
                    <path
                        key={`spoke-${index}`}
                        d={`M63 58 L${point[0]} ${point[1]} ${next[0]} ${next[1]}`}
                        fill="none" stroke="#9fb191" strokeWidth=".8"
                    />
                );
            })}
            {points.map((point, index) => (
                <circle
                    key={`node-${index}`}
                    cx={point[0]} cy={point[1]} r={index % 2 ? 6 : 4}
                    fill={index % 2 ? "#e0e8d5" : "#79936b"} stroke="#96aa86"
                />
            ))}
            <circle cx="63" cy="58" r="11" fill="#b5c6a3" stroke="#79936b"/>
            <circle cx="63" cy="58" r="4" fill="#526f4c"/>
        </>
    );
}

/** 代码插画：一个带标题栏与 { · } 符号的窗口。 */
function CodeArt() {
    return (
        <>
            <rect x="19" y="24" width="91" height="66" rx="4" fill="#e4eada" stroke="#9cad8b"/>
            <path d="M19 38h91" stroke="#aaba9a"/>
            <circle cx="26" cy="31" r="1.5" fill="#8a9c79"/>
            <circle cx="32" cy="31" r="1.5" fill="#8a9c79"/>
            <text x="34" y="69" fill="#789164" fontFamily="monospace" fontSize="26">{"{ · }"}</text>
        </>
    );
}

/** 叶片插画：一条茎与三片叶子。 */
function LeafArt() {
    return (
        <>
            <path d="M63 97Q57 57 77 22" fill="none" stroke="#758d65" strokeWidth="2"/>
            <path d="M63 75Q26 74 26 45q33 0 37 30" fill="#a6bb94"/>
            <path d="M67 56q31-3 34-31-28 0-34 31" fill="#799668"/>
            <path d="M75 29Q56 23 62 9q20 7 13 20" fill="#becbac"/>
        </>
    );
}

/** 层叠插画：三层菱形堆叠（系统/栈）。 */
function StackArt() {
    return (
        <>
            {[20, 40, 60].map((y, index) => (
                <g key={`layer-${index}`}>
                    <path d={`M25 ${y + 16} 65 ${y - 6} 104 ${y + 15} 65 ${y + 39}z`} fill={STACK_FILLS[index]} stroke="#8b9f78"/>
                    <path d={`m25 ${y + 16} 40 22 39-23`} fill="none" stroke="#8b9f78"/>
                </g>
            ))}
        </>
    );
}

/** 按类型选择内部图形。 */
function ArtInner({type}: {type: PostArtType}) {
    switch (type) {
        case "network": return <NetworkArt points={NETWORK_POINTS}/>;
        case "graph": return <NetworkArt points={GRAPH_POINTS}/>;
        case "code": return <CodeArt/>;
        case "leaf": return <LeafArt/>;
        case "stack": return <StackArt/>;
    }
}

/**
 * 文章卡片右侧的程序化 SVG 插画（移植自模板 artwork()）。
 * 共享网格背景 + 按 art 类型绘制五种图形；纯装饰，aria-hidden。
 * @param type 插画类型（取自 Post.art）
 */
function PostArt({type}: {type: PostArtType}) {
    return (
        <svg viewBox="0 0 126 112" aria-hidden="true" className="size-full">
            <path d="M0 28h126M0 56h126M0 84h126M31 0v112M63 0v112M95 0v112" stroke="#dce4d4" strokeWidth=".5"/>
            <ArtInner type={type}/>
        </svg>
    );
}

export default PostArt;
