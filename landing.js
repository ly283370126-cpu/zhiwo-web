/* 知我 — 极简官网首页交互与 60fps 高清轨迹画布 */
(function () {
  "use strict";

  const HERO_SCENES = [
    { index: "01 / 03", label: "动态轨迹预览", mode: "orbit" },
    { index: "02 / 03", label: "快慢变量分层", mode: "strata" },
    { index: "03 / 03", label: "证据链收敛", mode: "converge" }
  ];

  const DEMO_MODES = {
    fast: {
      title: "快变量 · 每日岗位动态",
      tag: "示例口径 · 按日 / 按周",
      num: "+18",
      sub: "近 24 小时追踪方向新增匹配岗位（控制台支持粘贴真实 JD 即时比对）",
      foot: "来源说明：真实使用时走公开招聘页或手动粘贴 JD，零反爬风险",
      slow: false,
      bars: [
        { label: "AI 视频工作流", pct: 86, val: "+8" },
        { label: "自动化内容运营", pct: 64, val: "+6" },
        { label: "AI 工具型策划", pct: 46, val: "+4" }
      ]
    },
    slow: {
      title: "慢变量 · 年度宏观供给",
      tag: "年度参考 · 非实时",
      num: "1,222 万",
      sub: "高校毕业生规模按年度公报更新，只作长期水位参考，不绘制伪实时日波动曲线",
      foot: "口径说明：教育部年度公开信息示例，请以当年正式统计公报为准",
      slow: true,
      bars: [
        { label: "年度统计口径", pct: 100, val: "1 次/年" },
        { label: "春招 / 秋招节奏", pct: 55, val: "季度级" },
        { label: "每日波动权重", pct: 6, val: "不插值" }
      ]
    }
  };

  const BENCHMARKS = [
    { name: "mem0ai/mem0", url: "https://github.com/mem0ai/mem0", note: "向量 + 知识图谱混合长期记忆，按需召回省 token。", status: "储备", applied: false },
    { name: "getzep/graphiti", url: "https://github.com/getzep/graphiti", note: "双时态知识图谱（validFrom / observedAt / supersedes）。", status: "已落地", applied: true },
    { name: "letta-ai/letta", url: "https://github.com/letta-ai/letta", note: "OS 式分层记忆块，支撑长周期有状态自主 Agent。", status: "储备", applied: false },
    { name: "eugeniughelbur/obsidian-second-brain", url: "https://github.com/eugeniughelbur/obsidian-second-brain", note: "多 Agent 共享纯 Markdown 日志本协同维护知识图谱。", status: "储备", applied: false },
    { name: "basicmachines-co/basic-memory", url: "https://github.com/basicmachines-co/basic-memory", note: ".md 原文归用户 + SQLite 向量索引 MCP，零平台锁定。", status: "储备", applied: false },
    { name: "NicholasSpisak/second-brain", url: "https://github.com/NicholasSpisak/second-brain", note: "严格隔离 raw 只读收件箱与 wiki 派生双链知识库。", status: "规范已写", applied: true },
    { name: "QingJ01/zhiwo", url: "https://github.com/QingJ01/zhiwo", note: "极简 me.md / now.md 跨工具可移植个人上下文。", status: "已落地", applied: true },
    { name: "srbhr/Resume-Matcher", url: "https://github.com/srbhr/Resume-Matcher", note: "确定性 JD 提取 + 原文证据片段 + 防编造硬护栏。", status: "已落地", applied: true },
    { name: "jramnai/ai-resume-analyzer", url: "https://github.com/jramnai/ai-resume-analyzer", note: "支持本地规则 / 本地模型与云端 API 双模式切换。", status: "已对齐", applied: true },
    { name: "0voice/Career_planning_path", url: "https://github.com/0voice/Career_planning_path", note: "20+ 技术方向职业规划与校招经验底料参考。", status: "储备", applied: false }
  ];

  function setupHeroCanvas() {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const w = canvas.width;
    const h = canvas.height;
    let sceneIdx = 0;
    let playing = true;
    let t = 0;
    let pointerX = 0;
    let pointerY = 0;

    function updateMeta() {
      const s = HERO_SCENES[sceneIdx];
      document.getElementById("hero-scene-index").textContent = s.index;
      document.getElementById("hero-scene-label").textContent = s.label;
    }

    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    });
    canvas.addEventListener("mouseleave", () => { pointerX = 0; pointerY = 0; });

    function drawGrid() {
      ctx.strokeStyle = "rgba(22, 22, 22, 0.04)";
      ctx.lineWidth = 1;
      for (let x = 80; x < w; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 85; y < h; y += 85) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    }

    function drawOrbit(cx, cy) {
      [
        { rx: 145, ry: 66, rot: -0.22, speed: 0.45, alpha: 0.5 },
        { rx: 245, ry: 112, rot: -0.18, speed: -0.26, alpha: 0.25 },
        { rx: 345, ry: 162, rot: -0.14, speed: 0.16, alpha: 0.14 }
      ].forEach((r, idx) => {
        ctx.save();
        ctx.translate(cx + pointerX * (idx + 1) * 6, cy + pointerY * (idx + 1) * 4);
        ctx.rotate(r.rot + Math.sin(t * 0.22 + idx) * 0.03);
        ctx.beginPath();
        ctx.strokeStyle = `rgba(38, 70, 63, ${r.alpha})`;
        ctx.lineWidth = idx === 0 ? 1.8 : 1.2;
        ctx.ellipse(0, 0, r.rx, r.ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        const dots = idx === 0 ? 1 : 2;
        for (let k = 0; k < dots; k++) {
          const ang = t * r.speed + idx * 1.4 + k * Math.PI;
          const px = Math.cos(ang) * r.rx;
          const py = Math.sin(ang) * r.ry;
          ctx.beginPath(); ctx.fillStyle = "rgba(38, 70, 63, 0.14)"; ctx.arc(px, py, 14, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.fillStyle = idx === 0 ? "#26463f" : "#4b5551"; ctx.arc(px, py, idx === 0 ? 6 : 4.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      });
      ctx.strokeStyle = "rgba(22, 22, 22, 0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx - 42, cy); ctx.lineTo(cx + 42, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy - 42); ctx.lineTo(cx, cy + 42); ctx.stroke();
      ctx.beginPath(); ctx.fillStyle = "#161616"; ctx.arc(cx, cy, 6.5, 0, Math.PI * 2); ctx.fill();
    }

    function drawStrata(cx, cy) {
      [
        { offset: 145, amp: 22, freq: 0.0055, speed: 0.25, color: "rgba(107,106,102,0.42)", lw: 2.2 },
        { offset: 10, amp: 34, freq: 0.011, speed: 0.65, color: "rgba(38,70,63,0.45)", lw: 1.6 },
        { offset: -125, amp: 44, freq: 0.022, speed: 1.15, color: "#26463f", lw: 2.2 }
      ].forEach((wv, i) => {
        ctx.beginPath();
        ctx.strokeStyle = wv.color;
        ctx.lineWidth = wv.lw;
        for (let x = 60; x <= w - 60; x += 6) {
          const y = cy + wv.offset + Math.sin(x * wv.freq + t * wv.speed + i) * wv.amp + pointerY * (i - 1) * 10;
          if (x === 60) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
      ctx.fillStyle = "#6b6a66";
      ctx.font = '20px -apple-system, "PingFang SC", "Microsoft YaHei UI", sans-serif';
      ctx.fillText("快变量 · 每日岗位信号", 64, cy - 188);
      ctx.fillText("慢变量 · 年度宏观水位", 64, cy + 106);
    }

    function drawConverge(cx, cy) {
      const sources = [{ x: 130, y: 170 }, { x: 130, y: 280 }, { x: 130, y: 400 }, { x: 130, y: 510 }];
      const gateX = cx - 40 + pointerX * 14;
      const outX = w - 140;
      sources.forEach((s, idx) => {
        ctx.beginPath(); ctx.strokeStyle = "rgba(38,70,63,0.28)"; ctx.lineWidth = 1.5;
        ctx.moveTo(s.x, s.y); ctx.bezierCurveTo(s.x + 150, s.y, gateX - 110, cy, gateX, cy); ctx.stroke();
        const p = (t * 0.35 + idx * 0.25) % 1;
        const bx = (1 - p) ** 3 * s.x + 3 * (1 - p) ** 2 * p * (s.x + 150) + 3 * (1 - p) * p ** 2 * (gateX - 110) + p ** 3 * gateX;
        const by = (1 - p) ** 3 * s.y + 3 * (1 - p) ** 2 * p * s.y + 3 * (1 - p) * p ** 2 * cy + p ** 3 * cy;
        ctx.beginPath(); ctx.fillStyle = "#26463f"; ctx.arc(bx, by, 5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#26463f"; ctx.lineWidth = 1.8; ctx.arc(s.x, s.y, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.beginPath(); ctx.strokeStyle = "#26463f"; ctx.lineWidth = 2.4; ctx.moveTo(gateX, cy); ctx.lineTo(outX, cy); ctx.stroke();
      ctx.beginPath(); ctx.fillStyle = "#26463f"; ctx.arc(gateX, cy, 10, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.fillStyle = "#161616"; ctx.arc(outX, cy, 8, 0, Math.PI * 2); ctx.fill();
    }

    function render() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#f4f3ef";
      ctx.fillRect(0, 0, w, h);
      drawGrid();
      const cx = w / 2, cy = h / 2;
      const mode = HERO_SCENES[sceneIdx].mode;
      if (mode === "orbit") drawOrbit(cx, cy);
      else if (mode === "strata") drawStrata(cx, cy);
      else drawConverge(cx, cy);
      if (playing && !reduceMotion) t += 0.022;
      requestAnimationFrame(render);
    }

    document.getElementById("hero-prev").addEventListener("click", () => { sceneIdx = (sceneIdx - 1 + HERO_SCENES.length) % HERO_SCENES.length; updateMeta(); });
    document.getElementById("hero-next").addEventListener("click", () => { sceneIdx = (sceneIdx + 1) % HERO_SCENES.length; updateMeta(); });
    document.getElementById("hero-toggle").addEventListener("click", (e) => { playing = !playing; e.target.textContent = playing ? "暂停" : "播放"; });
    updateMeta();
    render();
  }

  function setupDemoSwitch() {
    const buttons = document.querySelectorAll(".lp-switch-btn");
    const renderMode = (mode) => {
      const cfg = DEMO_MODES[mode];
      document.getElementById("demo-card-title").textContent = cfg.title;
      document.getElementById("demo-card-tag").textContent = cfg.tag;
      document.getElementById("demo-card-num").textContent = cfg.num;
      document.getElementById("demo-card-sub").textContent = cfg.sub;
      document.getElementById("demo-card-foot").textContent = cfg.foot;
      document.getElementById("demo-bars").innerHTML = cfg.bars.map(b => `
        <div class="lp-bar-row">
          <span class="lp-bar-label">${b.label}</span>
          <div class="lp-bar-track"><div class="lp-bar-fill ${cfg.slow ? "is-slow" : ""}" style="width:${b.pct}%"></div></div>
          <span class="lp-bar-val">${b.val}</span>
        </div>
      `).join("");
    };
    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        buttons.forEach(b => { const on = b === btn; b.classList.toggle("is-active", on); b.setAttribute("aria-selected", String(on)); });
        renderMode(btn.dataset.mode);
      });
    });
    renderMode("fast");
  }

  function renderBenchGrid() {
    const box = document.getElementById("lp-bench-grid");
    if (!box) return;
    box.innerHTML = BENCHMARKS.map((b, i) => `
      <a class="lp-bench-item" href="${b.url}" target="_blank" rel="noopener noreferrer">
        <div class="lp-bench-top">
          <span class="lp-bench-name">${String(i + 1).padStart(2, "0")} · ${b.name}</span>
          <span class="bench-status ${b.applied ? "" : "is-backlog"}">${b.status}</span>
        </div>
        <p class="lp-bench-note">${b.note}</p>
      </a>
    `).join("");
  }

  setupHeroCanvas();
  setupDemoSwitch();
  renderBenchGrid();
})();
