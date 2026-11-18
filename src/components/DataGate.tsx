import {usePostStore} from "../store/postStore.ts";
import {liveDot} from "../lib/styles.ts";

/**
 * 数据水合门：加载/错误态占位，ready 后由 Layout 渲染路由内容。
 * 自带 <main> 承接 base.css 元素定宽；样式为工具类，暗色自动生效。
 */
function DataGate() {
    const status = usePostStore(state => state.status);
    const error = usePostStore(state => state.error);
    const load = usePostStore(state => state.load);

    if (status === "error") {
        return (
            <main>
                <div className="px-[10px] py-[60px] text-center text-muted leading-[2]" role="alert">
                    <p className="my-[1em]">笔记加载失败：{error}</p>
                    <button type="button" className="mt-[18px] inline-flex items-center gap-[35px] rounded-[4px] px-[22px] py-[13px] bg-green text-white text-[12px] hover:bg-[#496c56] dark:bg-[#57734d]" onClick={() => void load()}>重试</button>
                </div>
            </main>
        );
    }
    return (
        <main>
            <div className="px-[10px] py-[60px] text-center text-muted leading-[2]" role="status" aria-live="polite">
                <span className={liveDot}></span> 正在加载笔记…
            </div>
        </main>
    );
}

export default DataGate;