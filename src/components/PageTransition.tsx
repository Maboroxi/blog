import {useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode} from "react";
import {useLocation, type Location} from "react-router-dom";

type Phase = "idle" | "exiting" | "entering";
type TransitionState = {
    displayed: Location;
    target: Location;
    phase: Phase;
    revision: number;
};
type PageTransitionProps = {
    enabled: boolean;
    children: (location: Location) => ReactNode;
};

const EXIT_MS = 120;
const ENTER_MS = 180;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(notify: () => void): () => void {
    const media = window.matchMedia(REDUCED_MOTION);
    media.addEventListener("change", notify);
    return () => media.removeEventListener("change", notify);
}

function readReducedMotion(): boolean {
    return window.matchMedia(REDUCED_MOTION).matches;
}

function isHomeWritingPair(from: string, to: string): boolean {
    const normalize = (path: string) => path.replace(/\/+$/, "") || "/";
    const source = normalize(from);
    const target = normalize(to);
    return (source === "/" && target === "/writing") || (source === "/writing" && target === "/");
}

/** 保留旧 location 直到淡出结束，避免路由立即卸载导致只有淡入、没有淡出。 */
function PageTransition({enabled, children}: PageTransitionProps) {
    const location = useLocation();
    // 订阅系统的“减少动态效果”设置，开启后跳过动画。
    const reducedMotion = useSyncExternalStore(subscribeReducedMotion, readReducedMotion);
    const containerRef = useRef<HTMLDivElement>(null);
    const lastFocusedRef = useRef<HTMLElement | null>(null);
    // displayed 是实际显示的地址，target 是本次导航目标。
    // phase 控制动画阶段，revision 区分不同导航，避免旧任务干扰新动画。
    const [state, setState] = useState<TransitionState>(() => ({
        displayed: location, target: location, phase: "idle", revision: 0,
    }));

    // 启动动画
    // 有条件地同步新导航，子路由渲染前就决定保留旧页还是立即切换。
    // 动画中返回旧页、前往详情，或开启减少动效时，立即取消旧任务。
    if (location !== state.target || ((!enabled || reducedMotion) && state.phase !== "idle")) {
        const animate = enabled && !reducedMotion && isHomeWritingPair(state.displayed.pathname, location.pathname);
        setState({
            displayed: animate ? state.displayed : location,
            target: location,
            phase: animate ? "exiting" : "idle",
            // 每处理一次动画+1
            revision: state.revision + 1,
        });
    }

    const finishPhase = useCallback((revision: number, phase: Phase) => {
        setState(current => {
            // 快速导航后，忽略旧批次或旧阶段的异步回调。
            if (current.revision !== revision || current.phase !== phase) return current;
            // 淡出完成才换页并淡入，淡入完成后回到静止状态。
            if (phase === "exiting") return {...current, displayed: current.target, phase: "entering"};
            if (phase === "entering") return {...current, phase: "idle"};
            return current;
        });
    }, []);

    useEffect(() => {
        if (state.phase === "idle") return;
        // transitionend 可能因浏览器节流或样式覆盖缺失，兜底保证内容不会一直透明/inert。
        const timeout = window.setTimeout(
            () => finishPhase(state.revision, state.phase),
            (state.phase === "exiting" ? EXIT_MS : ENTER_MS) + 80,
        );
        // 阶段或导航批次变化时，取消旧定时器。
        return () => window.clearTimeout(timeout);
    }, [state.phase, state.revision, finishPhase]);

    // 实际显示的页面改变时才回顶，并在浏览器绘制前完成。
    useLayoutEffect(() => {
        window.scrollTo({top: 0, behavior: "instant"});
    }, [state.displayed.pathname]);

    useLayoutEffect(() => {
        // 原焦点随旧页卸载时才补上焦点；不抢走 Header 中仍然有效的焦点。
        if (state.phase !== "idle" || !lastFocusedRef.current || lastFocusedRef.current.isConnected) return;
        if (document.activeElement === document.body) {
            const main = containerRef.current?.querySelector("main");
            if (main) {
                main.setAttribute("tabindex", "-1");
                main.focus({preventScroll: true});
            }
        }
        lastFocusedRef.current = null;
    }, [state.displayed, state.phase]);

    // 外层容器根据阶段调整透明度，过渡期间通过 inert 暂停交互。
    return (
        <div
            ref={containerRef}
            data-page-phase={state.phase}
            inert={state.phase !== "idle"}
            className={`motion-reduce:transition-none ${state.phase === "idle" ? "opacity-100 transition-none" : state.phase === "exiting" ? "transition-opacity opacity-0 ease-in" : "transition-opacity opacity-100 ease-out"}`}
            style={{transitionDuration: `${state.phase === "exiting" ? EXIT_MS : ENTER_MS}ms`}}
            onFocusCapture={event => { lastFocusedRef.current = event.target; }}
            onTransitionEnd={event => {
                // 只处理容器自身的透明度过渡，忽略子元素冒泡的事件。
                if (event.target !== event.currentTarget || event.propertyName !== "opacity") return;
                // 检查是否真的到达当前阶段的终点。
                // 忽略快速改向后、上一轮排队中的完成事件。
                const opacity = Number(window.getComputedStyle(event.currentTarget).opacity);
                if (state.phase === "exiting" && opacity > 0.001) return;
                if (state.phase === "entering" && opacity < 0.999) return;
                finishPhase(state.revision, state.phase);
            }}
        >
            {/* 路由使用显示地址，不立即跟随浏览器的最新地址。 */}
            {children(state.displayed)}
        </div>
    );
}

export default PageTransition;
