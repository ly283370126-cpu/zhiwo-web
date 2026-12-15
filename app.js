/* 知我 — 极简职业规划 MVP（脱敏示例版，纯前端离线可运行） */
(function () {
  "use strict";

  const STORAGE_KEY = "zhiwo_mvp_state_v1";
  const SKILL_DICT = [
    "短视频剪辑", "剪映", "达芬奇", "AE", "PR",
    "AI 提示词", "工作流自动化", "Python", "JavaScript", "Agent",
    "分镜脚本", "脚本文案", "数据复盘", "小红书运营", "抖音运营",
    "产品思维", "用户研究", "SQL", "Figma", "前端开发",
    "视频生成", "配音合成", "项目管理", "SEO", "私域转化"
  ];
  const SPARK_SERIES = [6, 8, 7, 10, 9, 12, 11, 13, 12, 15, 14, 16, 15, 18];
  const SCENES = [
    { index: "01 / 03", title: "能力收敛 · 从工具使用到稳定成品", mode: "orbit" },
    { index: "02 / 03", title: "信号分层 · 快变量日更，慢变量年看", mode: "layers" },
    { index: "03 / 03", title: "主线推进 · 每次只补最值钱的一项缺口", mode: "pulse" }
  ];
  const DEFAULT_PROFILE = {
    current: "内容创作者 / 设计师（示例角色，可在「我的经历」中替换为你的真实信息）",
    goal: "AI 工作流创作者 / 独立产品开发者（示例目标）",
    skills: ["短视频剪辑", "AI 提示词", "工作流自动化", "脚本文案", "Python"],
    experience: "（示例）具备内容制作与工具提效经验，坚持低成本快速验证与「成品 > 系统」原则；点击编辑填入你的真实项目与成果。"
  };
  const BENCHMARKS = [
    { name: "mem0ai/mem0", url: "https://github.com/mem0ai/mem0", note: "向量 + 知识图谱混合记忆，按需召回省 token", status: "储备", applied: false },
    { name: "getzep/graphiti", url: "https://github.com/getzep/graphiti", note: "双时态字段（validFrom / observedAt / supersedes）", status: "已落地", applied: true },
    { name: "letta-ai/letta", url: "https://github.com/letta-ai/letta", note: "分层核心/召回记忆块，支撑长周期 Agent", status: "储备", applied: false },
    { name: "eugeniughelbur/obsidian-second-brain", url: "https://github.com/eugeniughelbur/obsidian-second-brain", note: "多 Agent 共享纯 Markdown 日志本协同维护", status: "储备", applied: false },
    { name: "basicmachines-co/basic-memory", url: "https://github.com/basicmachines-co/basic-memory", note: ".md 原文归用户 + SQLite 向量索引 MCP", status: "储备", applied: false },
    { name: "NicholasSpisak/second-brain", url: "https://github.com/NicholasSpisak/second-brain", note: "raw 只读收件箱与 wiki 派生库严格隔离", status: "规范已写", applied: true },
    { name: "QingJ01/zhiwo", url: "https://github.com/QingJ01/zhiwo", note: "极简 me.md / now.md 跨工具个人上下文导出", status: "已落地", applied: true },
    { name: "srbhr/Resume-Matcher", url: "https://github.com/srbhr/Resume-Matcher", note: "确定性提取 + 原文证据片段 + 防编造边界", status: "已落地", applied: true },
    { name: "jramnai/ai-resume-analyzer", url: "https://github.com/jramnai/ai-resume-analyzer", note: "本地规则/本地模型与云端 API 双支持", status: "已对齐", applied: true },
    { name: "0voice/Career_planning_path", url: "https://github.com/0voice/Career_planning_path", note: "20+ 方向路径与校招经验底料参考", status: "储备", applied: false }
  ];
  const DEFAULT_JDS = [
    {
      id: "jd-1", title: "AI 视频工作流内容创作者", source: "示例数据 · 公开招聘口径", salary: "15k–25k",
      validFrom: "2026-12-15T00:00:00+08:00", observedAt: "2026-12-15T22:35:00+08:00", supersedes: null,
      body: "负责短视频与 AI 视频生成工作流设计，熟悉剪映、分镜脚本、AI 提示词、视频生成、配音合成及数据复盘，能够持续输出可复用的爆款成品并推动工作流自动化。"
    },
    {
      id: "jd-2", title: "新媒体内容策略与自动化运营", source: "示例数据 · 公开招聘口径", salary: "12k–20k",
      validFrom: "2026-12-15T00:00:00+08:00", observedAt: "2026-12-15T22:35:00+08:00", supersedes: null,
      body: "负责抖音运营与小红书运营，基于数据复盘迭代选题脚本文案，使用 Agent 与工作流自动化提升日产效率，沉淀轻资产内容模板与私域转化链路。"
    },
    {
      id: "jd-3", title: "AI 工具型产品策划（内容方向）", source: "示例数据 · 公开招聘口径", salary: "18k–30k",
      validFrom: "2026-12-15T00:00:00+08:00", observedAt: "2026-12-15T22:35:00+08:00", supersedes: null,
      body: "理解创作者短视频剪辑场景，具备产品思维、用户研究与项目管理能力，能用 Python 或前端开发快速验证原型，推动 Agent 工具从想法到上线。"
    }
  ];
  const TIMELINE_NODES = [
    { stage: "阶段 01 · 起点与经历", title: "稳定产出基盘", detail: "以当前核心技能保住现金流，同时把可复用的流程、提示词和踩坑记录沉淀下来，不盲目重开重资产。" },
    { stage: "阶段 02 · 当前能力锚点", title: "工具提效与自动化", detail: "盘点你现有的实战优势与可迁移技能，找出跨出纯执行岗位的底层筹码。" },
    { stage: "阶段 03 · 近期跃迁窗口", title: "补齐高频缺口并出成品", detail: "先对照真实追踪岗位把排在最前的 1–2 项能力缺口落地成对外可看的作品，用真实反馈校验方向。" },
    { stage: "阶段 04 · 目标方向", title: "可持续作品闭环", detail: "跑通「选题 → 自动化生成 → 精修发布 → 反馈复盘」的闭环，让「知我」成为持续校准方向的极简驾驶舱。" }
  ];

  const state = loadState();
  let activeNodeIdx = 1, activeSceneIdx = 0, scenePlaying = true;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          profile: parsed.profile || structuredClone(DEFAULT_PROFILE),
          jds: Array.isArray(parsed.jds) && parsed.jds.length ? parsed.jds : structuredClone(DEFAULT_JDS),
          ai: parsed.ai || { baseUrl: "", model: "", apiKey: "" },
          history: Array.isArray(parsed.history) ? parsed.history : []
        };
      }
    } catch (_e) {}
    const nowIso = new Date().toISOString();
    return {
      profile: structuredClone(DEFAULT_PROFILE),
      jds: structuredClone(DEFAULT_JDS),
      ai: { baseUrl: "", model: "", apiKey: "" },
      history: [{ id: "evt-init", observedAt: nowIso, validFrom: nowIso, action: "初始化", summary: "建立知我独立站点，已纳入 10 大对标项目清单、快慢变量分层与双时态记录契约", supersedes: null }]
    };
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (_e) { showToast("浏览器存储受限，本次更改仅在当前页面生效"); }
  }

  function recordHistory(action, summary) {
    const prevId = state.history.length ? state.history[0].id : null;
    const nowIso = new Date().toISOString();
    state.history.unshift({ id: "evt-" + Date.now(), observedAt: nowIso, validFrom: nowIso, action, summary, supersedes: prevId });
    state.history = state.history.slice(0, 30);
  }

  function normalizeSkills(list) { return Array.from(new Set(list.map(s => s.trim()).filter(Boolean))); }
  function extractSkills(text) {
    const lower = (text || "").toLowerCase();
    return SKILL_DICT.filter(skill => lower.includes(skill.toLowerCase()));
  }
  function extractEvidenceSnippet(text, keyword) {
    const src = String(text || "");
    const idx = src.toLowerCase().indexOf(keyword.toLowerCase());
    if (idx < 0) return "";
    const start = Math.max(0, idx - 10), end = Math.min(src.length, idx + keyword.length + 14);
    return (start > 0 ? "…" : "") + src.slice(start, end) + (end < src.length ? "…" : "");
  }
  function escapeHtml(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function analyzeJds() {
    const userSkills = new Set(state.profile.skills.map(s => s.toLowerCase()));
    const gapCounts = new Map();
    const evaluated = state.jds.map(jd => {
      const combined = jd.title + " " + jd.body;
      const required = extractSkills(combined);
      const hit = [], miss = [], evidence = [];
      required.forEach(skill => {
        if (userSkills.has(skill.toLowerCase())) hit.push(skill);
        else {
          miss.push(skill);
          gapCounts.set(skill, (gapCounts.get(skill) || 0) + 1);
          const quote = extractEvidenceSnippet(combined, skill);
          if (quote) evidence.push({ skill, quote });
        }
      });
      return { ...jd, required, hit, miss, evidence, score: required.length ? Math.round((hit.length / required.length) * 100) : 0 };
    });
    return { evaluated, sortedGaps: Array.from(gapCounts.entries()).sort((a, b) => b[1] - a[1]) };
  }

  function buildLocalBrief(analysis) {
    const { evaluated, sortedGaps } = analysis;
    const avgScore = evaluated.length ? Math.round(evaluated.reduce((acc, item) => acc + item.score, 0) / evaluated.length) : 0;
    const topGaps = sortedGaps.slice(0, 3).map(([name, cnt]) => `${name}（${cnt} 个岗位提及）`);
    const best = evaluated.slice().sort((a, b) => b.score - a.score)[0];
    return [
      {
        title: `当前综合匹配度约 ${avgScore}%`,
        body: best ? `与你当前能力最贴近的方向是「${best.title}」（匹配度 ${best.score}%），可优先围绕它打造 1 个可公开展示的代表成品。` : "暂未添加追踪岗位，去「岗位动态」粘贴真实 JD 即可开始差集比对。",
        meta: `依据：${evaluated.length} 个已追踪岗位 · 本地技能词库比对`
      },
      {
        title: topGaps.length ? "本周最值得补齐的缺口" : "当前追踪岗位的关键要求已覆盖",
        body: topGaps.length ? `高频缺口集中在：${topGaps.join("、")}。建议一次只挑 1 项塞进真实作品，避免继续空搭系统。` : "可以补充更有挑战性的真实高阶 JD，校准下一阶段跃迁目标。",
        meta: "口径：仅基于你导入的 JD 正文与个人技能字段，非外部实时预测"
      },
      {
        title: "宏观节奏提醒（慢变量）",
        body: "年度毕业生规模只做背景水位参考，不按日焦虑波动；把注意力放在每周可验证的成品数量与岗位反馈上。",
        meta: "策略对齐：「成品 > 系统」"
      }
    ];
  }

  function renderBrief(lines, modeLabel) {
    document.getElementById("brief-list").innerHTML = lines.map(item => `
      <li class="brief-item"><div><strong>${escapeHtml(item.title)}</strong>：${escapeHtml(item.body)}<span class="brief-meta">${escapeHtml(item.meta)}</span></div></li>
    `).join("");
    document.getElementById("analysis-mode-tag").textContent = modeLabel;
  }

  async function runAnalysis(forceRemote) {
    const analysis = analyzeJds();
    renderAllViews(analysis);
    if (forceRemote && state.ai.apiKey && state.ai.baseUrl && state.ai.model) {
      document.getElementById("analysis-mode-tag").textContent = "模型研判中…";
      try {
        const endpoint = state.ai.baseUrl.replace(/\/+$/, "") + "/chat/completions";
        const prompt = [
          "你是极简职业规划助手「知我」。必须严格遵守防幻觉约束（借鉴 Resume-Matcher）：",
          "1. 只能引用以下真实输入字段，严禁编造实时毕业生人数、未提供的招聘总量或用户简历中不存在的经历；",
          "2. 用纯中文返回 3 条精炼结论（JSON 数组，每项含 title, body, meta 字段，meta 必须写明依据来源）。",
          `当前阶段：${state.profile.current}`, `长期目标：${state.profile.goal}`,
          `已掌握技能：${state.profile.skills.join("、")}`, `追踪岗位数：${analysis.evaluated.length}`,
          `追踪岗位确定性缺口：${analysis.sortedGaps.map(([k, v]) => `${k}(${v})`).join("、") || "无"}`
        ].join("\n");
        const resp = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": `Bearer ${state.ai.apiKey}` },
          body: JSON.stringify({ model: state.ai.model, messages: [{ role: "user", content: prompt }], temperature: 0.3 })
        });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const data = await resp.json();
        const match = (data.choices?.[0]?.message?.content || "").match(/\[[\s\S]*\]/);
        const parsed = match ? JSON.parse(match[0]) : null;
        if (!Array.isArray(parsed) || !parsed.length) throw new Error("返回格式非 JSON 数组");
        renderBrief(parsed.slice(0, 3), `已连接模型 · ${state.ai.model}`);
        showToast("已通过外部模型刷新研判");
        return;
      } catch (err) { showToast(`模型调用失败（${err.message}），已回退到本地引擎`); }
    }
    renderBrief(buildLocalBrief(analysis), state.ai.apiKey ? "本地规则引擎（可点「重新研判」调模型）" : "本地规则引擎 · 可选接模型");
  }

  function renderTimeline() {
    const track = document.getElementById("timeline-track");
    track.innerHTML = TIMELINE_NODES.map((node, idx) => `
      <button class="timeline-node ${idx === activeNodeIdx ? "is-active" : ""}" type="button" data-idx="${idx}" role="listitem">
        <div class="node-dot" aria-hidden="true"></div>
        <div class="node-stage">${escapeHtml(node.stage)}</div>
        <div class="node-title">${escapeHtml(node.title)}</div>
      </button>
    `).join("");
    document.getElementById("timeline-detail").textContent = TIMELINE_NODES[activeNodeIdx].detail;
    track.querySelectorAll(".timeline-node").forEach(btn => btn.addEventListener("click", () => { activeNodeIdx = Number(btn.dataset.idx); renderTimeline(); }));
  }

  function renderSparkline() {
    const svg = document.getElementById("job-sparkline");
    const readout = document.getElementById("spark-hover-readout");
    const w = 320, h = 64, padX = 6, padY = 8;
    const maxV = Math.max(...SPARK_SERIES), minV = Math.min(...SPARK_SERIES), span = Math.max(1, maxV - minV);
    const pts = SPARK_SERIES.map((val, i) => ({ x: padX + (i / (SPARK_SERIES.length - 1)) * (w - padX * 2), y: h - padY - ((val - minV) / span) * (h - padY * 2), val, dayOffset: SPARK_SERIES.length - 1 - i }));
    const d = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    svg.innerHTML = `<path d="${d} L${pts[pts.length - 1].x.toFixed(1)},${h} L${pts[0].x.toFixed(1)},${h} Z" fill="rgba(38,70,63,0.08)"></path><path d="${d}" fill="none" stroke="#26463f" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"></path>${pts.map(p => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3" fill="#ffffff" stroke="#26463f" stroke-width="1.4" opacity="${p.dayOffset === 0 ? 1 : 0}" data-off="${p.dayOffset}"></circle>`).join("")}`;
    svg.onmousemove = (e) => {
      const rect = svg.getBoundingClientRect(), relX = ((e.clientX - rect.left) / rect.width) * w;
      let nearest = pts[0];
      pts.forEach(p => { if (Math.abs(p.x - relX) < Math.abs(nearest.x - relX)) nearest = p; });
      readout.textContent = nearest.dayOffset === 0 ? `今日 +${nearest.val}` : `${nearest.dayOffset} 天前 +${nearest.val}`;
      svg.querySelectorAll("circle").forEach(c => c.setAttribute("opacity", Number(c.dataset.off) === nearest.dayOffset ? "1" : "0"));
    };
  }

  function renderJds(analysis) {
    const list = document.getElementById("jd-list");
    document.getElementById("jd-count-label").textContent = `${analysis.evaluated.length} 个岗位`;
    document.getElementById("metric-skill-shifts").textContent = `${analysis.sortedGaps.length} 项`;
    if (!analysis.evaluated.length) { list.innerHTML = `<p class="macro-note">还没有追踪任何岗位，在左侧粘贴一个真实 JD 试试。</p>`; return; }
    list.innerHTML = analysis.evaluated.map(jd => `
      <div class="jd-card">
        <div class="jd-top"><div class="jd-title">${escapeHtml(jd.title)}</div><div class="jd-score tabular">${jd.score}% 匹配</div></div>
        <div class="jd-meta">${escapeHtml(jd.source || "手动粘贴")}${jd.salary ? " · " + escapeHtml(jd.salary) : ""}${jd.observedAt ? " · 录入于 " + escapeHtml(jd.observedAt.slice(0, 10)) : ""}</div>
        <div class="jd-tags">${jd.hit.map(s => `<span class="tag tag-hit">已具备 · ${escapeHtml(s)}</span>`).join("")}${jd.miss.map(s => `<span class="tag tag-miss">待补齐 · ${escapeHtml(s)}</span>`).join("")}${!jd.required.length ? `<span class="tag">未命中内置技能词</span>` : ""}</div>
        ${jd.evidence && jd.evidence.length ? `<div class="jd-evidence">原文依据（防编造校验）：${jd.evidence.slice(0, 2).map(ev => `<strong>${escapeHtml(ev.skill)}</strong>「${escapeHtml(ev.quote)}」`).join("；")}</div>` : ""}
        <div class="jd-actions"><button class="text-link" type="button" data-del-jd="${escapeHtml(jd.id)}">移除</button></div>
      </div>
    `).join("");
    list.querySelectorAll("[data-del-jd]").forEach(btn => btn.addEventListener("click", () => {
      state.jds = state.jds.filter(item => item.id !== btn.dataset.delJd);
      saveState(); runAnalysis(false);
    }));
  }

  function renderGapSummary(analysis) {
    const box = document.getElementById("gap-summary");
    if (!analysis.sortedGaps.length) { box.innerHTML = `<p class="macro-note">当前所有已追踪岗位的识别关键词都已覆盖。</p>`; return; }
    const maxCnt = analysis.sortedGaps[0][1];
    box.innerHTML = analysis.sortedGaps.map(([skill, cnt]) => {
      const pct = Math.round((cnt / maxCnt) * 100);
      return `<div class="gap-row"><div><strong>${escapeHtml(skill)}</strong><span class="brief-meta">出现在 ${cnt} 个追踪岗位要求中</span></div><div class="gap-bar-wrap"><div class="gap-bar" style="width:${pct}%"></div></div></div>`;
    }).join("");
  }

  function renderBenchmarksAndHistory() {
    const benchBox = document.getElementById("benchmark-list");
    if (benchBox) benchBox.innerHTML = BENCHMARKS.map((b, i) => `
      <div class="bench-row">
        <div class="bench-top"><a class="bench-link" href="${escapeHtml(b.url)}" target="_blank" rel="noopener noreferrer">${i + 1}. ${escapeHtml(b.name)}</a><span class="bench-status ${b.applied ? "" : "is-backlog"}">${escapeHtml(b.status)}</span></div>
        <div class="jd-meta">${escapeHtml(b.note)}</div>
      </div>
    `).join("");
    const countLabel = document.getElementById("history-count-label");
    if (countLabel) countLabel.textContent = `${BENCHMARKS.length} 个对标项目 · ${state.history.length} 条变更记录`;
    const histBox = document.getElementById("history-list");
    if (histBox) histBox.innerHTML = state.history.slice(0, 8).map(item => `
      <div class="history-row"><div class="history-time">${escapeHtml((item.observedAt || "").slice(0, 19).replace("T", " "))} · ${escapeHtml(item.action || "更新")}</div><div>${escapeHtml(item.summary || "")}</div></div>
    `).join("");
  }

  function renderAllViews(analysis) { renderTimeline(); renderSparkline(); renderJds(analysis); renderGapSummary(analysis); renderBenchmarksAndHistory(); }
  function fillProfileForm() {
    document.getElementById("profile-current").value = state.profile.current || "";
    document.getElementById("profile-goal").value = state.profile.goal || "";
    document.getElementById("profile-skills").value = (state.profile.skills || []).join(", ");
    document.getElementById("profile-experience").value = state.profile.experience || "";
  }

  function setupMotionCanvas() {
    const canvas = document.getElementById("motion-canvas"), ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t = 0;
    const updateCaption = () => { document.getElementById("scene-index").textContent = SCENES[activeSceneIdx].index; document.getElementById("scene-title").textContent = SCENES[activeSceneIdx].title; };
    function drawFrame() {
      const w = canvas.width, h = canvas.height, cx = w / 2, cy = h / 2;
      ctx.clearRect(0, 0, w, h); ctx.fillStyle = "#f4f3ef"; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(22,22,22,0.045)"; ctx.lineWidth = 1;
      for (let x = 64; x < w; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 52; y < h; y += 52) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
      const mode = SCENES[activeSceneIdx].mode;
      if (mode === "orbit") {
        [56, 98, 144].forEach((r, idx) => {
          ctx.beginPath(); ctx.strokeStyle = idx === 0 ? "rgba(38,70,63,0.42)" : "rgba(38,70,63,0.16)"; ctx.lineWidth = idx === 0 ? 1.4 : 1;
          ctx.ellipse(cx, cy, r * 1.45, r * 0.56, 0, 0, Math.PI * 2); ctx.stroke();
          const a = t * (0.45 - idx * 0.1) + idx * 1.7;
          ctx.beginPath(); ctx.fillStyle = "#26463f"; ctx.arc(cx + Math.cos(a) * r * 1.45, cy + Math.sin(a) * r * 0.56, idx === 0 ? 5 : 3.5, 0, Math.PI * 2); ctx.fill();
        });
        ctx.beginPath(); ctx.fillStyle = "#161616"; ctx.arc(cx, cy, 4.5, 0, Math.PI * 2); ctx.fill();
      } else if (mode === "layers") {
        ctx.beginPath(); ctx.strokeStyle = "rgba(107,106,102,0.4)"; ctx.lineWidth = 1.6;
        for (let x = 24; x <= w - 24; x += 6) { const y = cy + 34 + Math.sin(x * 0.008 + t * 0.25) * 18; if (x === 24) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke();
        ctx.beginPath(); ctx.strokeStyle = "#26463f"; ctx.lineWidth = 1.8;
        for (let x = 24; x <= w - 24; x += 4) { const y = cy - 22 + Math.sin(x * 0.032 + t * 1.15) * 20 + Math.cos(x * 0.06 - t * 0.7) * 7; if (x === 24) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke();
      } else {
        const steps = 6, startX = 64, stepW = (w - 128) / (steps - 1);
        ctx.beginPath(); ctx.strokeStyle = "rgba(38,70,63,0.35)"; ctx.lineWidth = 1.5;
        for (let i = 0; i < steps; i++) { const x = startX + i * stepW, y = h - 54 - i * 30; if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); } ctx.stroke();
        const p = (t * 0.55) % (steps - 1), i0 = Math.floor(p), px = startX + p * stepW, py = h - 54 - p * 30;
        for (let i = 0; i < steps; i++) { const x = startX + i * stepW, y = h - 54 - i * 30; ctx.beginPath(); ctx.fillStyle = i <= i0 ? "#26463f" : "#ffffff"; ctx.strokeStyle = "#26463f"; ctx.lineWidth = 1.4; ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
        ctx.beginPath(); ctx.fillStyle = "rgba(38,70,63,0.18)"; ctx.arc(px, py, 13, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.fillStyle = "#26463f"; ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill();
      }
      if (scenePlaying && !reduceMotion) t += 0.025;
      requestAnimationFrame(drawFrame);
    }
    document.getElementById("btn-scene-prev").addEventListener("click", () => { activeSceneIdx = (activeSceneIdx - 1 + SCENES.length) % SCENES.length; updateCaption(); });
    document.getElementById("btn-scene-next").addEventListener("click", () => { activeSceneIdx = (activeSceneIdx + 1) % SCENES.length; updateCaption(); });
    document.getElementById("btn-scene-toggle").addEventListener("click", (e) => { scenePlaying = !scenePlaying; e.target.textContent = scenePlaying ? "暂停" : "播放"; });
    updateCaption(); drawFrame();
  }

  function switchView(name) {
    document.querySelectorAll(".nav-tab").forEach(tab => { const a = tab.dataset.view === name; tab.classList.toggle("is-active", a); tab.setAttribute("aria-selected", String(a)); });
    document.querySelectorAll(".view").forEach(view => { const a = view.id === `view-${name}`; view.classList.toggle("is-active", a); view.hidden = !a; });
  }

  let toastTimer = null;
  function showToast(msg) { const el = document.getElementById("toast"); el.textContent = msg; el.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 2600); }

  function bindEvents() {
    document.querySelectorAll(".nav-tab").forEach(tab => tab.addEventListener("click", () => switchView(tab.dataset.view)));
    document.getElementById("btn-go-profile").addEventListener("click", () => switchView("profile"));
    document.getElementById("btn-inspect-gaps").addEventListener("click", () => switchView("profile"));
    document.getElementById("btn-run-analysis").addEventListener("click", () => runAnalysis(true));

    document.getElementById("jd-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = document.getElementById("jd-title").value.trim(), source = document.getElementById("jd-source").value.trim(), salary = document.getElementById("jd-salary").value.trim(), body = document.getElementById("jd-body").value.trim();
      if (!title || !body) return;
      const nowIso = new Date().toISOString();
      state.jds.unshift({ id: "jd-" + Date.now(), title, source: source || "手动粘贴", salary, validFrom: nowIso, observedAt: nowIso, supersedes: null, body });
      recordHistory("新增岗位", `加入追踪「${title}」（来源：${source || "手动粘贴"}）`);
      saveState(); e.target.reset(); runAnalysis(false); showToast("已加入追踪并更新匹配度");
    });

    document.getElementById("btn-reset-jds").addEventListener("click", () => {
      state.jds = structuredClone(DEFAULT_JDS);
      recordHistory("恢复示例", "重置追踪岗位为示例口径清单");
      saveState(); runAnalysis(false); showToast("已恢复示例岗位");
    });

    document.getElementById("profile-form").addEventListener("submit", (e) => {
      e.preventDefault();
      state.profile = {
        current: document.getElementById("profile-current").value.trim(),
        goal: document.getElementById("profile-goal").value.trim(),
        skills: normalizeSkills(document.getElementById("profile-skills").value.split(/[,，、\n]/)),
        experience: document.getElementById("profile-experience").value.trim()
      };
      recordHistory("更新画像", `更新目标「${state.profile.goal || "未填"}」与 ${state.profile.skills.length} 项技能`);
      saveState(); runAnalysis(false); showToast("个人经历已保存并重新研判");
    });

    document.getElementById("btn-export-md").addEventListener("click", () => {
      const analysis = analyzeJds();
      const topGaps = analysis.sortedGaps.slice(0, 5).map(([s, c]) => `- ${s}（出现在 ${c} 个追踪岗位）`).join("\n") || "- 暂无";
      [
        { name: "me.md", content: `# me.md — 知我个人稳定档案\n\n- 当前阶段：${state.profile.current || "未填"}\n- 长期目标：${state.profile.goal || "未填"}\n- 已掌握技能：${state.profile.skills.join("、") || "未填"}\n\n## 关键经历与边界\n${state.profile.experience || "暂无"}` },
        { name: "now.md", content: `# now.md — 知我当前状态快照\n\n- 导出时间：${new Date().toISOString()}\n- 已追踪岗位：${analysis.evaluated.length} 个\n\n## 优先补齐的技能缺口\n${topGaps}` }
      ].forEach(file => {
        const blob = new Blob([file.content], { type: "text/markdown;charset=utf-8" }), url = URL.createObjectURL(blob), a = document.createElement("a");
        a.href = url; a.download = file.name; a.click(); URL.revokeObjectURL(url);
      });
      recordHistory("导出上下文", "导出 me.md 与 now.md（跨工具可移植格式）");
      saveState(); renderBenchmarksAndHistory(); showToast("已导出 me.md 与 now.md");
    });

    document.getElementById("btn-export-profile").addEventListener("click", () => {
      const payload = JSON.stringify({ exportedAt: new Date().toISOString(), profile: state.profile, jds: state.jds }, null, 2);
      const blob = new Blob([payload], { type: "application/json;charset=utf-8" }), url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = "zhiwo-profile-backup.json"; a.click(); URL.revokeObjectURL(url); showToast("已导出本地配置备份");
    });

    const modal = document.getElementById("ai-modal");
    document.getElementById("open-ai-settings").addEventListener("click", () => {
      document.getElementById("ai-base-url").value = state.ai.baseUrl || "";
      document.getElementById("ai-model").value = state.ai.model || "";
      document.getElementById("ai-api-key").value = state.ai.apiKey || "";
      modal.hidden = false;
    });
    document.getElementById("close-ai-modal").addEventListener("click", () => { modal.hidden = true; });
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });
    document.getElementById("ai-settings-form").addEventListener("submit", (e) => {
      e.preventDefault();
      state.ai = { baseUrl: document.getElementById("ai-base-url").value.trim(), model: document.getElementById("ai-model").value.trim(), apiKey: document.getElementById("ai-api-key").value.trim() };
      saveState(); modal.hidden = true; showToast(state.ai.apiKey ? "模型配置已保存，点击「重新研判」即可调用" : "已切换为纯本地规则引擎");
    });
    document.getElementById("btn-clear-ai").addEventListener("click", () => {
      state.ai = { baseUrl: "", model: "", apiKey: "" }; saveState();
      document.getElementById("ai-base-url").value = ""; document.getElementById("ai-model").value = ""; document.getElementById("ai-api-key").value = "";
      showToast("已清空模型密钥");
    });
  }

  const now = new Date();
  document.getElementById("today-date").textContent = `${now.getFullYear()} 年 ${now.getMonth() + 1} 月 ${now.getDate()} 日`;
  fillProfileForm(); bindEvents(); setupMotionCanvas(); runAnalysis(false);
})();
