import {create} from "zustand";
import {fetchPosts} from "../lib/api.ts";
import {deriveCategories, deriveTagCounts, sortPosts, type Post} from "../lib/posts.ts";

type PostStatus = "idle" | "loading" | "ready" | "error";   // union，不用 enum（erasableSyntaxOnly）

type PostStore = {
    posts: Post[];
    categories: {name: string; count: number}[];
    tagCounts: {tag: string; count: number}[];
    status: PostStatus;
    error: string | null;
    load: () => Promise<void>;
};

/**
 * 文章数据 store（服务器是真值源，不用 persist）。对齐 themeStore 单数先例。
 * 列表级派生（排序/categories/tagCounts）留在前端，吸收 localeCompare collation 差异。
 */
export const usePostStore = create<PostStore>((set, get) => ({
    posts: [],
    categories: [],
    tagCounts: [],
    status: "idle",
    error: null,
    load: async () => {
        // 用 get() 读最新状态（非闭包快照）；首个 await 前同步 set，StrictMode 双调用去重
        const status = get().status;
        if (status === "loading" || status === "ready") return;
        set({status: "loading", error: null});
        try {
            const posts = sortPosts(await fetchPosts());
            set({
                posts,
                categories: deriveCategories(posts),
                tagCounts: deriveTagCounts(posts),
                status: "ready",
            });
        } catch (err) {
            // error 态可重试（守卫只挡 loading/ready）
            set({status: "error", error: err instanceof Error ? err.message : "笔记加载失败。"});
        }
    },
}));
