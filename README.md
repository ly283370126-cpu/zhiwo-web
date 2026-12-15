# 知我 · 极简 AI 职业规划网站

本仓库为与个人私有知识库**完全解耦**的独立前端产品（脱敏示例版），无后端密钥、纯静态零依赖，支持本地双击运行或 GitHub Pages 直接托管。

## 设计与架构要点

1. **极简高质感视觉**：暖白底（`#F9F8F6`）、纯白细框卡片（`1px #E6E4DF`）、深森林青灰（`#26463F`）单强调色、`tabular-nums` 等宽数字对齐，无霓虹与花哨渐变。
2. **快慢变量诚实分层**：
   - **快变量（每日岗位动态）**：演示折线明确标注示例口径；真实分析走用户手动粘贴 JD 的零反爬通道。
   - **慢变量（年度宏观供给）**：高校毕业生规模明确标注为年度参考（非实时），不伪造日波动曲线。
3. **动态解读画布**：零外部图片/视频依赖，使用纯 Canvas 60fps 绘制多幕极简轨迹动效，支持暂停/切换与 `prefers-reduced-motion`。
4. **零成本开箱即用**：默认使用纯本地规则差集引擎；如需真实大模型研判，点右上角「设置」填入你自己的 OpenAI 兼容接口（密钥仅存当前浏览器 `localStorage`）。

## 运行方式

直接用浏览器双击打开 [index.html](index.html) 进入**极简官网首页**，点击「进入控制台」即可打开 [app.html](app.html) 完整交互工作台；无需安装依赖或启动本地服务器。

## 页面与文档结构

- [index.html](index.html) — 官网首页（首屏动态轨迹交互画布 + 三大理念 + 快慢变量口径切换 + 10 大对标矩阵）
- [app.html](app.html) — 交互控制台（总览 / 岗位动态 JD 差集 / 我的经历与变更轨迹）
- [landing.css](landing.css) / [landing.js](landing.js) — 官网首页样式与 60fps Canvas 动效
- [styles.css](styles.css) / [app.js](app.js) — 控制台与共享极简视觉令牌
- [BENCHMARKS.md](BENCHMARKS.md) — GitHub 10 大同类型开源对标项目与吸收状态
- [DATA_CONTRACT.md](DATA_CONTRACT.md) — 快慢变量、双时态记录（Graphiti）、防幻觉校验（Resume-Matcher）与 `me.md`/`now.md` 契约
