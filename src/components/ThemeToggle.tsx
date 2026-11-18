import {useThemeStore} from "../store/themeStore.ts";

/** 深浅主题切换按钮（月亮图标）。点击翻转主题，aria-label 随当前主题切换。 */
function ThemeToggle() {
    const theme = useThemeStore(state => state.theme);
    const toggle = useThemeStore(state => state.toggle);
    return (
        <button
            type="button"
            className="flex items-center justify-center gap-[10px] p-[8px]"
            onClick={toggle}
            aria-label={theme === "dark" ? "切换浅色模式" : "切换深色模式"}
        >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[18px] fill-none stroke-current [stroke-width:1.4]">
                <path d="M20 14a8.5 8.5 0 0 1-10-10A8.5 8.5 0 1 0 20 14Z"/>
            </svg>
        </button>
    );
}

export default ThemeToggle;