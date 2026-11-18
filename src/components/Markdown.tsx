import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import "./Markdown.css";

// Markdown 渲染组件:children 就是正文字符串。
// react-markdown 直接产出 React 元素、原始 HTML 默认按纯文本显示,
// 所以不需要 dangerouslySetInnerHTML/DOMPurify,贴进来的 <script> 不会执行。
// remarkGfm 额外点亮 GitHub 方言:表格、删除线、任务列表。
function Markdown({children}: {children: string}) {
    return (
        <div className="markdown-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown>
        </div>
    );
}
export default Markdown;
