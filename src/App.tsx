import {BrowserRouter} from "react-router-dom";
import Layout from "./components/Layout.tsx";

function App() {
    // 外壳（Header/Footer）由 Layout 提供；文章来自后端 API（postStore 水合），主题由 themeStore 管理。
    // basename 对齐 Vite base，子路径部署不断链。二期插槽：/research /projects /about。
    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Layout/>
        </BrowserRouter>
    );
}

export default App;
