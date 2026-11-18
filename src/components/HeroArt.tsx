/**
 * 首页 hero 插画（移植自模板 index.html 的 .hero-art）：
 * 用轨道、纸张与生长的植物表达「不断连接和生长的想法」。
 * 作为带描述的图像暴露给辅助技术：aria-label 放在 role=img 的 <svg> 上
 * （放在普通 div 上属于 generic 角色，命名无效）。defs 的 id 加 hero- 前缀防冲突。
 */
function HeroArt() {
    return (
        <div className="relative dark:opacity-80 mobile:mt-0 mobile:w-full mobile:max-w-[360px] mobile:self-center">
            <svg viewBox="0 0 500 420" role="img" aria-label="用轨道与植物表达不断连接和生长的想法" className="w-full max-h-[420px] mobile:max-h-[275px]">
                <defs>
                    <pattern id="hero-dots" width="18" height="18" patternUnits="userSpaceOnUse">
                        <circle cx="1" cy="1" r=".7" fill="#a7b3a3" opacity=".45"/>
                    </pattern>
                    <linearGradient id="hero-paper" x1="0" y1="0" x2="1" y2="1">
                        <stop stopColor="#f5f7ee"/>
                        <stop offset="1" stopColor="#dce5d3"/>
                    </linearGradient>
                </defs>
                <rect x="24" y="16" width="452" height="380" fill="url(#hero-dots)"/>
                <circle cx="263" cy="211" r="151" fill="none" stroke="#c5cdbc" strokeDasharray="3 7"/>
                <ellipse cx="263" cy="215" rx="185" ry="66" fill="none" stroke="#9bad98" transform="rotate(-27 263 215)"/>
                <ellipse cx="263" cy="215" rx="165" ry="65" fill="none" stroke="#bdc8b5" transform="rotate(33 263 215)"/>
                <path d="m130 278 121 60 136-77-121-58z" fill="#c7d3bf" opacity=".25"/>
                <path d="m130 262 121 60 136-77-121-58z" fill="#e6eadc" stroke="#8d9e85"/>
                <path d="M130 247v15l121 60v-15z" fill="#d7dfcd" stroke="#8d9e85"/>
                <path d="m251 307 136-77v15l-136 77z" fill="#b4c6aa" stroke="#8d9e85"/>
                <path d="m130 247 121 60 136-77-121-58z" fill="url(#hero-paper)" stroke="#8d9e85"/>
                <path d="m157 250 92 45 109-62-92-44z" fill="none" stroke="#c6d1bd"/>
                <path d="m179 250 70 34 88-50" fill="none" stroke="#c6d1bd"/>
                <path d="M255 261q-3-65 22-125" fill="none" stroke="#40634c" strokeWidth="3"/>
                <path d="M260 218q-56-3-64-48 52-1 64 48Z" fill="#6b8862"/>
                <path d="M267 185q39-7 48-49-43-1-48 49Z" fill="#40634c"/>
                <path d="M276 141q-22-16-17-45 29 11 17 45Z" fill="#9cae7e"/>
                <path d="m208 183 51 35m43-69-35 36" stroke="#d0ddbf" fill="none" strokeWidth="1"/>
                <circle cx="105" cy="250" r="6" fill="#466450"/>
                <circle cx="401" cy="254" r="5" fill="#bdc9ac"/>
                <circle cx="327" cy="71" r="4" fill="#b99a62"/>
                <path d="M105 250V128h52M401 254v75h-37" stroke="#9baa92" strokeDasharray="3 4" fill="none"/>
                {/* 标签文字用 textAnchor=middle 居中于框内：monospace 文本宽 99px，左对齐会溢出窄框右缘 */}
                <rect x="57" y="102" width="112" height="32" rx="5" fill="#f9faf5" stroke="#c8d1c0"/>
                <text x="113" y="122" fontSize="11" fill="#50654b" fontFamily="monospace" textAnchor="middle">ideas.connect()</text>
                <rect x="326" y="314" width="133" height="32" rx="5" fill="#f9faf5" stroke="#c8d1c0"/>
                <text x="392.5" y="334" fontSize="11" fill="#50654b" fontFamily="monospace" textAnchor="middle">learning.grow()</text>
                <text x="221" y="384" fontSize="10" letterSpacing="2" fill="#7d8c74" fontFamily="monospace">WORK IN PROGRESS</text>
            </svg>
            {/*<span className="mt-0 block text-center font-serif text-[11px] tracking-[2px] text-[#8b9483] mobile:mt-[-3px] mobile:text-[9px]">每一个想法，都有生长的可能。</span>*/}
        </div>
    );
}

export default HeroArt;
