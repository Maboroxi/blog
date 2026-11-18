import {useEffect} from "react";
import {Route, Routes} from "react-router-dom";
import Header from "./Header.tsx";
import Footer from "./Footer.tsx";
import DataGate from "./DataGate.tsx";
import PageTransition from "./PageTransition.tsx";
import Home from "../pages/Home.tsx";
import Writing from "../pages/Writing.tsx";
import PostDetail from "../pages/PostDetail.tsx";
import NotFound from "../pages/NotFound.tsx";
import {usePostStore} from "../store/postStore.ts";

/**
 * 全站外壳：Header 常驻，正文与 Footer 共用页面过渡。
 * 首页隐藏 Footer；PageTransition 在实际替换内容时回顶。
 * 不渲染 <main>——各页与 DataGate 自带语义 <main>（base.css 按元素定宽）。
 * 数据 ready 后才渲染路由内容，故 PostDetail 的 undefined→NotFound 只在真缺失时触发（无 404 闪烁）。
 */
function Layout() {
    const status = usePostStore(state => state.status);
    const load = usePostStore(state => state.load);
    useEffect(() => {
        void load();
    }, [load]);
    return (
        <>
            <Header/>
            <PageTransition enabled={status === "ready"}>
                {location => (
                    <>
                        {status === "ready" ? (
                            <Routes location={location}>
                                <Route path="/" element={<Home/>}/>
                                <Route path="/writing" element={<Writing/>}/>
                                <Route path="/post/:slug" element={<PostDetail/>}/>
                                <Route path="*" element={<NotFound/>}/>
                            </Routes>
                        ) : <DataGate/>}
                        {location.pathname !== "/" && <Footer/>}
                    </>
                )}
            </PageTransition>
        </>
    );
}

export default Layout;
