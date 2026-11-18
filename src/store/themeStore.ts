import {create} from "zustand";

type Theme = "light" | "dark";

// 与模板及 index.html 防闪烁脚本共用的存储键；存裸字符串 "dark"/"light"
const STORAGE_KEY = "unfinished-theme";

/**
 * 读取初始主题：仅当 localStorage 显式存了 "dark" 才用深色，否则默认浅色。
 * 不跟随系统 prefers-color-scheme（与模板一致）；读取失败（隐私模式）退回浅色。
 * @returns 初始主题
 */
function readInitialTheme(): Theme {
    try {
        return localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light";
    } catch {
        return "light";
    }
}

type ThemeStore = {
    theme: Theme;
    toggle: () => void;
};

/**
 * 全局主题 store。不用 persist 中间件：模板存的是裸字符串而非 {state, version} JSON，
 * 保持格式兼容。任何组件 useThemeStore(选择器) 直接取用，无需 Provider。
 */
export const useThemeStore = create<ThemeStore>((set) => ({
    theme: readInitialTheme(),
    toggle: () => set(state => ({theme: state.theme === "dark" ? "light" : "dark"})),
}));

/**
 * 把主题应用到 DOM 并持久化：切换 <body> 的 dark 类（CSS 钩子），写回 localStorage。
 * @param theme 当前主题
 */
function applyTheme(theme: Theme): void {
    document.body.classList.toggle("dark", theme === "dark");
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        /* 隐私模式写入失败：仅本次会话生效，忽略 */
    }
}

// 模块级初始化 + 订阅：保证 body 类与 store 一致（即使防闪烁脚本未执行），
// 且 StrictMode 双挂载只注册一次；类切换与写盘均幂等。
applyTheme(useThemeStore.getState().theme);
useThemeStore.subscribe(state => applyTheme(state.theme));
