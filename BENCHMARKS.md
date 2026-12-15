# 知我 · 10 大开源对标项目与吸收清单

> 原则：**先入库对标，按需吸收，守住「成品 > 系统」**。第一版仅落地第 2、8 项（以及第 7 项的极简导出契约），其余作为演进储备，绝不一口气叠重框架。

| # | 项目 | 定位与体量参考 | 核心可借鉴设计 | 知我当前状态 |
| :--- | :--- | :--- | :--- | :--- |
| 1 | [mem0ai/mem0](https://github.com/mem0ai/mem0) | AI 长期记忆层（约 6 万–7 万+ 星） | 向量 + 知识图谱混合记忆，按需召回用户偏好省 token | 储备（多用户上线阶段接入） |
| 2 | [getzep/graphiti](https://github.com/getzep/graphiti) | 双时态知识图谱（约 2 万–3.2 万+ 星） | **双时态字段**（事件生效时间 `validFrom` + 录入时间 `observedAt` + 替代链 `supersedes`） | **已落地**至 `DATA_CONTRACT.md` 与 `app.js` 变更轨迹 |
| 3 | [letta-ai/letta](https://github.com/letta-ai/letta) | 有状态 Agent 框架（约 2.5 万+ 星） | OS 式分层记忆块（核心/召回），支撑长周期自主任务 | 储备（接入后台自主代理时参考） |
| 4 | [eugeniughelbur/obsidian-second-brain](https://github.com/eugeniughelbur/obsidian-second-brain) | Obsidian AI 第二大脑（约 5.7 千+ 星） | 多 Agent 共享纯 Markdown 日志本协同维护知识图谱 | 储备（与个人知识库架构对齐） |
| 5 | [basicmachines-co/basic-memory](https://github.com/basicmachines-co/basic-memory) | 本地记忆 MCP（约 4.9 千星） | `.md` 原文归用户 + SQLite 向量索引给 AI 查，零平台锁定 | 储备（本地索引层可选） |
| 6 | [NicholasSpisak/second-brain](https://github.com/NicholasSpisak/second-brain) | Karpathy LLM Wiki 模式 | 严格隔离只读 `raw/` 收件箱与 AI 维护的 `wiki/` 双链库 | 规范已写入 `DATA_CONTRACT.md` |
| 7 | [QingJ01/zhiwo](https://github.com/QingJ01/zhiwo) | 本地个人上下文内核 | 用极简 `me.md` / `now.md` 跨多个 AI 工具共享个人档案 | **已落地**本地一键导出 `me.md` / `now.md` |
| 8 | [srbhr/Resume-Matcher](https://github.com/srbhr/Resume-Matcher) | AI 简历与 JD 匹配器 | **确定性规则校验 + 防编造边界**（仅引用真实 JD 与经历原文，拒绝臆造） | **已落地**至 `app.js` 证据片段与模型提示词硬约束 |
| 9 | [jramnai/ai-resume-analyzer](https://github.com/jramnai/ai-resume-analyzer) | 轻量简历与缺口分析器 | 本地 Ollama / 云端 API 双模式，缺口打分与改写建议 | **已对齐**（本地规则引擎 + 可选 OpenAI 兼容接口） |
| 10 | [0voice/Career_planning_path](https://github.com/0voice/Career_planning_path) | 职业规划与校招路径库 | 20+ 技术方向路线与毕业生求职经验，作慢变量内容底料 | 储备（后续补充行业模板时引用） |
