// ALGO STUDIO — Web UI Controller & Canvas Renderer

const state = {
  category: "sorting",
  algoId: "bubble",
  frames: [],
  frameIndex: 0,
  playing: false,
  timer: null,
  speed: 25,
  baseArray: [],
  searchTarget: 42,
  strText: "ABABDABACDABABCABAB",
  strPattern: "ABABCABAB"
};

const el = {
  sidebar: document.getElementById("sidebar"),
  menuToggle: document.getElementById("menuToggle"),
  categoryList: document.getElementById("categoryList"),
  themeSelect: document.getElementById("themeSelect"),
  algoSelect: document.getElementById("algoSelect"),
  customInputs: document.getElementById("customInputs"),
  compBest: document.getElementById("compBest"),
  compAvg: document.getElementById("compAvg"),
  compWorst: document.getElementById("compWorst"),
  compSpace: document.getElementById("compSpace"),
  statusText: document.getElementById("statusText"),
  stepCounter: document.getElementById("stepCounter"),
  canvas: document.getElementById("vizCanvas"),
  domStage: document.getElementById("domStage"),
  playBtn: document.getElementById("playBtn"),
  pauseBtn: document.getElementById("pauseBtn"),
  stepBtn: document.getElementById("stepBtn"),
  resetBtn: document.getElementById("resetBtn"),
  speedSlider: document.getElementById("speedSlider"),
  speedValue: document.getElementById("speedValue")
};

function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function randomArray(len = 28) {
  return Array.from({ length: len }, () => Math.floor(Math.random() * 90) + 10);
}

function populateAlgorithms() {
  const list = window.ALGO_CATALOG[state.category] || [];
  el.algoSelect.innerHTML = list
    .map(a => `<option value="${a.id}">${a.name}</option>`)
    .join("");
  state.algoId = list[0]?.id || "";
  updateComplexityBadge();
  renderCustomInputs();
}

function updateComplexityBadge() {
  const list = window.ALGO_CATALOG[state.category] || [];
  const meta = list.find(a => a.id === state.algoId) || {};
  el.compBest.textContent = meta.best || "-";
  el.compAvg.textContent = meta.avg || "-";
  el.compWorst.textContent = meta.worst || "-";
  el.compSpace.textContent = meta.space || "-";
}

function renderCustomInputs() {
  el.customInputs.innerHTML = "";
  if (state.category === "searching") {
    el.customInputs.innerHTML = `
      <label class="field-label" for="searchTargetInput">Target</label>
      <input id="searchTargetInput" class="control-input" type="number" value="${state.searchTarget}" />
    `;
    document.getElementById("searchTargetInput").addEventListener("change", (e) => {
      state.searchTarget = Number(e.target.value) || 0;
      rebuildFrames(false);
    });
  } else if (state.category === "string") {
    el.customInputs.innerHTML = `
      <label class="field-label" for="strTextInput">Text</label>
      <input id="strTextInput" class="control-input wide" type="text" value="${state.strText}" />
      <label class="field-label" for="strPatInput">Pattern</label>
      <input id="strPatInput" class="control-input" type="text" value="${state.strPattern}" />
    `;
    document.getElementById("strTextInput").addEventListener("input", (e) => {
      state.strText = e.target.value.toUpperCase();
      rebuildFrames(false);
    });
    document.getElementById("strPatInput").addEventListener("input", (e) => {
      state.strPattern = e.target.value.toUpperCase();
      rebuildFrames(false);
    });
  }
}

function rebuildFrames(newData = true) {
  stopPlayback();
  if (newData || state.baseArray.length === 0) {
    state.baseArray = randomArray(28);
    if (state.category === "searching") {
      state.searchTarget = state.baseArray[Math.floor(Math.random() * state.baseArray.length)];
      const targetInput = document.getElementById("searchTargetInput");
      if (targetInput) targetInput.value = state.searchTarget;
    }
  }

  switch (state.category) {
    case "sorting":
      state.frames = generateSortingFrames(state.algoId, state.baseArray);
      break;
    case "searching":
      state.frames = generateSearchingFrames(state.algoId, state.baseArray, state.searchTarget);
      break;
    case "graph":
      state.frames = generateGraphFrames(state.algoId);
      break;
    case "tree":
      state.frames = generateTreeFrames(state.algoId);
      break;
    case "dp":
      state.frames = generateDpFrames(state.algoId);
      break;
    case "sliding":
      state.frames = generateSlidingFrames(state.algoId);
      break;
    case "string":
      state.frames = generateStringFrames(state.algoId, state.strText, state.strPattern);
      break;
  }

  state.frameIndex = 0;
  renderCurrentFrame();
}

function renderCurrentFrame() {
  const frame = state.frames[state.frameIndex];
  const total = state.frames.length;
  el.stepCounter.textContent = `Step ${total ? state.frameIndex + 1 : 0} / ${total}`;

  if (!frame) return;
  el.statusText.textContent = frame.status || "";

  const isDom = frame.type === "dp" || frame.type === "sequence";
  el.canvas.classList.toggle("hidden", isDom);
  el.domStage.classList.toggle("hidden", !isDom);

  if (isDom) {
    renderDomFrame(frame);
  } else {
    renderCanvasFrame(frame);
  }
}

function renderDomFrame(frame) {
  if (frame.type === "dp") {
    const [ar, ac] = frame.active || [-1, -1];
    let html = `<table class="dp-table"><thead><tr>${frame.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>`;
    frame.rows.forEach((row, r) => {
      html += `<tr>${row.map((val, c) => {
        const cls = r === ar && c === ac ? "dp-cell-active" : "";
        return `<td class="${cls}">${val}</td>`;
      }).join("")}</tr>`;
    });
    html += `</tbody></table>`;
    el.domStage.innerHTML = html;
  } else if (frame.type === "sequence") {
    const [wl, wr] = frame.window || [-1, -1];
    const activeSet = new Set(frame.active || []);
    const matchSet = new Set(frame.matches || []);
    const boxes = frame.items.map((ch, idx) => {
      const cls = ["char-box"];
      if (matchSet.has(idx)) cls.push("match");
      else if (activeSet.has(idx)) cls.push("active");
      if (idx >= wl && idx <= wr) cls.push("window");
      return `<div class="${cls.join(" ")}"><span>${ch}</span><span class="idx">${idx}</span></div>`;
    }).join("");
    const patHtml = frame.pattern ? `<div class="field-label">Pattern: <strong>${frame.pattern}</strong></div>` : "";
    el.domStage.innerHTML = `${patHtml}<div class="char-row">${boxes}</div>`;
  }
}

function renderCanvasFrame(frame) {
  const rect = el.canvas.parentElement.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  el.canvas.width = Math.max(300, Math.floor(rect.width * dpr));
  el.canvas.height = Math.max(240, Math.floor(rect.height * dpr));
  const ctx = el.canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const w = rect.width;
  const h = rect.height;
  ctx.clearRect(0, 0, w, h);

  const primary = cssVar("--viz-primary");
  const highlight = cssVar("--viz-highlight");
  const success = cssVar("--viz-success");
  const inactive = cssVar("--viz-inactive");
  const edgeColor = cssVar("--viz-edge");
  const textMain = cssVar("--text-main");

  if (frame.type === "bars") {
    const arr = frame.arr;
    const n = arr.length;
    const padX = 24, padTop = 28, padBottom = 28;
    const plotW = w - padX * 2;
    const plotH = h - padTop - padBottom;
    const maxVal = Math.max(...arr, 1);
    const barW = plotW / n;
    const hiSet = new Set(frame.highlights || []);
    const sortedSet = new Set(frame.sorted || []);

    if (frame.range) {
      const [lo, hi] = frame.range;
      ctx.fillStyle = "rgba(255,255,255,0.04)";
      ctx.fillRect(padX + lo * barW, padTop, (hi - lo + 1) * barW, plotH);
    }

    arr.forEach((val, i) => {
      const bh = (val / maxVal) * plotH;
      const x = padX + i * barW + barW * 0.12;
      const y = padTop + (plotH - bh);
      const bw = Math.max(4, barW * 0.76);

      ctx.fillStyle = hiSet.has(i) ? highlight : sortedSet.has(i) ? success : primary;
      ctx.beginPath();
      ctx.roundRect(x, y, bw, bh, [4, 4, 0, 0]);
      ctx.fill();

      if (barW >= 18) {
        ctx.fillStyle = textMain;
        ctx.font = "600 11px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(String(val), x + bw / 2, y - 6);
      }
    });
  } else if (frame.type === "graph") {
    const activeNodes = new Set(frame.activeNodes || []);
    const visitedNodes = new Set(frame.visitedNodes || []);
    const activeEdges = new Set(frame.activeEdges || []);
    const mstEdges = new Set(frame.mstEdges || []);

    frame.edges.forEach((e, idx) => {
      const u = frame.nodes[e.u], v = frame.nodes[e.v];
      const x1 = u.x * w, y1 = u.y * h, x2 = v.x * w, y2 = v.y * h;
      ctx.strokeStyle = activeEdges.has(idx) ? highlight : mstEdges.has(idx) ? success : inactive;
      ctx.lineWidth = activeEdges.has(idx) || mstEdges.has(idx) ? 4 : 2;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      ctx.fillStyle = textMain;
      ctx.font = "700 12px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(String(e.w), (x1 + x2) / 2, (y1 + y2) / 2 - 6);
    });

    frame.nodes.forEach((nd, i) => {
      const x = nd.x * w, y = nd.y * h;
      ctx.fillStyle = activeNodes.has(i) ? highlight : visitedNodes.has(i) ? success : primary;
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = edgeColor;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.font = "800 14px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(nd.label, x, y);

      if (frame.labels) {
        ctx.fillStyle = textMain;
        ctx.font = "700 11px Segoe UI, sans-serif";
        ctx.fillText(`d=${frame.labels[i]}`, x, y + 34);
      }
    });
  } else if (frame.type === "tree") {
    const visited = new Set(frame.visited || []);
    frame.nodes.forEach(nd => {
      [nd.left, nd.right].forEach(childId => {
        if (childId === null) return;
        const ch = frame.nodes[childId];
        ctx.strokeStyle = inactive;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(nd.x * w, nd.y * h);
        ctx.lineTo(ch.x * w, ch.y * h);
        ctx.stroke();
      });
    });

    frame.nodes.forEach(nd => {
      const x = nd.x * w, y = nd.y * h;
      ctx.fillStyle = frame.active === nd.id ? highlight : visited.has(nd.val) ? success : primary;
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.font = "800 14px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(nd.val), x, y);
    });
  }
}

function getDelayMs() {
  return Math.max(12, Math.round(900 / state.speed));
}

function startPlayback() {
  if (state.playing) return;
  if (state.frameIndex >= state.frames.length - 1) state.frameIndex = 0;
  state.playing = true;
  el.playBtn.disabled = true;
  el.pauseBtn.disabled = false;

  const tick = () => {
    if (!state.playing) return;
    if (state.frameIndex < state.frames.length - 1) {
      state.frameIndex++;
      renderCurrentFrame();
      state.timer = setTimeout(tick, getDelayMs());
    } else {
      stopPlayback();
    }
  };
  state.timer = setTimeout(tick, getDelayMs());
}

function stopPlayback() {
  state.playing = false;
  clearTimeout(state.timer);
  el.playBtn.disabled = false;
  el.pauseBtn.disabled = true;
}

// Event Wiring
el.categoryList.addEventListener("click", (e) => {
  const btn = e.target.closest(".category-item");
  if (!btn) return;
  document.querySelectorAll(".category-item").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  state.category = btn.dataset.category;
  el.sidebar.classList.remove("open");
  populateAlgorithms();
  rebuildFrames(true);
});

el.algoSelect.addEventListener("change", (e) => {
  state.algoId = e.target.value;
  updateComplexityBadge();
  rebuildFrames(false);
});

el.themeSelect.addEventListener("change", (e) => {
  document.documentElement.setAttribute("data-theme", e.target.value);
  renderCurrentFrame();
});

el.playBtn.addEventListener("click", startPlayback);
el.pauseBtn.addEventListener("click", stopPlayback);
el.stepBtn.addEventListener("click", () => {
  stopPlayback();
  if (state.frameIndex < state.frames.length - 1) {
    state.frameIndex++;
    renderCurrentFrame();
  }
});
el.resetBtn.addEventListener("click", () => rebuildFrames(true));

el.speedSlider.addEventListener("input", (e) => {
  state.speed = Number(e.target.value);
  el.speedValue.textContent = `${state.speed}x`;
});

el.menuToggle.addEventListener("click", () => el.sidebar.classList.toggle("open"));
window.addEventListener("resize", renderCurrentFrame);

// Boot
populateAlgorithms();
rebuildFrames(true);
