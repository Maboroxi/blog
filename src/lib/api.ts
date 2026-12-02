import {POST_ART_TYPES, type Post, type PostArtType} from "./posts.ts";

// 永远相对路径：dev 经 Vite proxy 同源、prod 同源托管；子路径部署用 VITE_API_BASE_URL。
// 用 || 而非 ??（空串会绕过 proxy）；去尾斜杠避免 //posts。
const API_BASE: string = (import.meta.env.VITE_API_BASE_URL || "/api/v1").replace(/\/+$/, "");

function normalizeArt(value: unknown): PostArtType {
    const name = typeof value === "string" ? value.trim().toLowerCase() : "";
    if (name === "system") return "stack";
    return (POST_ART_TYPES as readonly string[]).includes(name) ? (name as PostArtType) : "leaf";
}

// 传输层守卫：结构字段 slug 必填，坏行抛错→错误门（暴露契约漂移，避免幽灵卡片）；
// 可选展示字段给缺省。不重复派生 excerpt/title（服务端是派生权威）。
function normalizePost(raw: unknown): Post {
    if (typeof raw !== "object" || raw === null) {
        throw new Error("笔记数据格式不正确。");
    }
    const obj = raw as Record<string, unknown>;
    if (typeof obj.slug !== "string" || obj.slug === "") {
        throw new Error("笔记数据格式不正确。");
    }
    const tags = Array.isArray(obj.tags) ? (obj.tags as unknown[]) : [];
    const minutes = obj.minutes;
    return {
        slug: obj.slug,
        title: typeof obj.title === "string" ? obj.title : "",
        date: typeof obj.date === "string" ? obj.date : "",
        excerpt: typeof obj.excerpt === "string" ? obj.excerpt : "",
        content: typeof obj.content === "string" ? obj.content : "",
        category: typeof obj.category === "string" && obj.category !== "" ? obj.category : "未分类",
        tags: tags.filter((tag): tag is string => typeof tag === "string"),
        minutes: typeof minutes === "number" && Number.isFinite(minutes) ? Math.max(1, Math.floor(minutes)) : 1,
        pinned: obj.pinned === true,
        art: normalizeArt(obj.art),
    };
}

/** 拉取全量文章（含 content）。单一请求路径，未来 OAuth credentials/401 在此一处接入。 */
export async function fetchPosts(): Promise<Post[]> {
    // 演示/测试开关：开启 VITE_USE_MOCK=true 时动态加载本地 Mock 数据，未开启时构建期会被 tree-shake 移除
    if (import.meta.env.VITE_USE_MOCK === "true") {
        const {MOCK_POSTS} = await import("./mockPosts.ts");
        return MOCK_POSTS.map(normalizePost);
    }

    let response: Response;
    try {
        response = await fetch(`${API_BASE}/posts`, {
            headers: {Accept: "application/json"},
            signal: AbortSignal.timeout(15000),
        });
    } catch (err) {
        if (err instanceof DOMException && err.name === "TimeoutError") {
            throw new Error("笔记服务响应超时，请稍后重试。", {cause: err});
        }
        throw new Error("无法连接笔记服务，请稍后重试。", {cause: err});
    }
    if (!response.ok) {
        throw new Error(`笔记服务返回错误（${response.status}）。`);
    }
    let data: unknown;
    try {
        data = await response.json();
    } catch (err) {
        throw new Error("笔记数据格式不正确。", {cause: err});
    }
    const list = (data as {posts?: unknown} | null)?.posts;
    if (!Array.isArray(list)) {
        throw new Error("笔记数据格式不正确。");
    }
    return list.map(normalizePost);
}
