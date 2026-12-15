# 知我 · 数据契约与防幻觉规范

本契约吸收自 `getzep/graphiti`（双时态事实追踪）、`srbhr/Resume-Matcher`（确定性校验与防编造边界）、`NicholasSpisak/second-brain`（`raw/` 与 `wiki/` 隔离）及 `QingJ01/zhiwo`（`me.md` / `now.md` 可移植上下文）。

## 1. 仓库与存储边界（防隐私泄露）

- **个人私有知识库**：仅做知识沉淀与长期记忆，**严禁**直接改造成对外公开网站。
- **`zhiwo-web`（对外/交互式职业规划产品）**：只保存用户主动填入的经历、追踪 JD 与结构化状态。
- **`raw/` 与 `wiki/` 逻辑分离**：原始粘贴 JD / 导出公报视为不可变原始材料（`raw`），AI 生成的研判与缺口汇总视为派生视图（`wiki`），禁止用 AI 摘要反向覆盖原始记录。

## 2. 快慢变量分层契约（严禁伪造实时曲线）

```json
{
  "id": "signal-20261215-01",
  "variableType": "fast",
  "metric": "tracked_jd_skill_gap",
  "value": 3,
  "unit": "项",
  "source": "手动粘贴 JD / 公开招聘页",
  "sourceUrl": "",
  "validFrom": "2026-12-15T00:00:00+08:00",
  "validTo": null,
  "observedAt": "2026-12-15T22:40:00+08:00",
  "supersedes": null,
  "confidence": "deterministic"
}
```

- `variableType: "fast"`：每日/每周变化的公开岗位增减、JD 高频技能漂移、薪资区间。
- `variableType: "slow"`：年度高校毕业生基数、政策周期、行业长期路径。**禁止**将年度统计量插值渲染成每日实时波动曲线。
- **双时态字段（借鉴 Graphiti）**：
  - `validFrom` / `validTo`：该事实在现实中生效的起止时间；
  - `observedAt`：系统观察并录入该事实的时间；
  - `supersedes`：若更新旧结论，指向被替代记录的 `id`，不直接抹掉历史演进轨迹。

## 3. 防幻觉与确定性校验护栏（借鉴 Resume-Matcher）

1. **先确定性提取，再大模型润色**：关键词命中、技能缺口、频次排序必须由纯规则函数计算，并附带原文证据片段（`evidence`）。
2. **禁止编造口径**：大模型 prompt 必须显式禁止虚构实时毕业生人数、未提供来源的招聘总量或用户简历中不存在的经历。
3. **来源与时间戳必填**：每条 AI 研判必须在 `meta` 字段标明依据来源（例如“基于 N 个已追踪岗位 + 本地经历”）。
4. **密钥安全红线**：`localStorage` 存储 API Key 仅限本地单机演示；正式生产环境**必须**迁移至服务端代理接口，前端零密钥。

## 4. 可移植个人上下文导出（借鉴 `QingJ01/zhiwo` / `basic-memory`）

支持一键导出：
- `me.md`：稳定身份、长期目标、已掌握技能与核心原则（如「成品 > 系统」）；
- `now.md`：当前阶段、已追踪岗位匹配快照与最优先补齐的 1–3 项技能缺口。
