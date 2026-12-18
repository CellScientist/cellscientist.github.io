const stages = [
  [
    "Launch|启动",
    "One question, two brain regions|一个问题，两个脑区",
    "Does measurement depth explain why Gad1 is detected more often in one brain region? This replay follows a recorded Linux Evolve run. No model calls or uploads are needed.|为什么两个脑区的 Gad1 检出率有差异？测量深度能解释差距吗？这里回放的是 Linux 版 Evolve 的一次真实任务，无需上传数据或调用模型。",
  ],
  [
    "Data check|数据检查",
    "Check the 3,005 captured cells|检查 3,005 个捕获细胞",
    "The public GSE60361 dataset includes cell identifiers, region, capture chip and molecule counts. Animal IDs are unavailable, so the comparison stays at the cell level.|公开数据集 GSE60361 记录了细胞编号、脑区、捕获芯片和分子计数。没有动物个体编号，因此这次比较仅描述捕获的细胞。",
  ],
  [
    "Ideas|生成想法",
    "Three ways to test the question|三种研究思路",
    "The agent proposed three approaches. Each handles the link between measurement depth and gene detection differently.|AI 提出了三个候选方向，分别从不同角度评估测量深度和基因检出之间的关系。",
  ],
  [
    "Probes|初步实验",
    "Test each idea on a smaller scale|逐个开展初步实验",
    "All three probes completed. Evolve advanced the first idea to the main study to compare the observed gap with a depth-adjusted estimate.|三个初步实验均完成。Evolve 选中第一个方向进入主实验，比较原始差距和深度调整后的估计差距。",
  ],
  [
    "Main study|主实验",
    "Count cells with detectable Gad1|统计检出 Gad1 的细胞",
    "The raw difference was 1.30 percentage points. The agent then fitted a logistic model using total molecule count and the number of detected genes to account for depth.|原始差值为 1.30 个百分点。AI 随后拟合逻辑回归模型，用分子总数和检出基因数来调整测量深度的影响。",
  ],
  [
    "Validation|验证",
    "Check the result across depth groups|在不同深度组中验证",
    "The adjusted gap grew to 6.79 percentage points. A separate stratified estimate gave 6.27 points. The run also included 1,000 bootstrap samples and 200 label permutations.|调整后差距扩大到 6.79 个百分点。另一种分层估计得到 6.27 个百分点。该任务还做了 1,000 次自助重采样和 200 次标签置换。",
  ],
  [
    "Evaluation|科研评估",
    "The initial prediction did not hold|初始预测未获支持",
    "The agent predicted a smaller gap after adjustment. It found a larger one. The analysis passed internal checks, but the origin of the gap remains unresolved.|AI 预测调整后差距会缩小，结果却扩大了。分析通过了内部检查，但差距的来源仍不确定。",
  ],
  [
    "Writing|论文写作",
    "Draft and critique the manuscript|撰写并审阅论文",
    "The software assembled the results and figures into an English draft. Its automated reviewer recommended rejection, flagging possible chip confounding and a limitation of the permutation test.|软件将结果和图表写入英文初稿。自动审稿建议拒稿，指出芯片混杂和置换检验的局限性。",
  ],
  [
    "Paper PDF|论文 PDF",
    "Inspect the original six-page draft|查看六页原始初稿",
    "The job finished after 28 minutes and 10 seconds. You can inspect its three figures and read the AI-generated PDF. This run demonstrates the workflow, and the findings still require human review.|任务在 28 分 10 秒后结束。你可以查看三张图和 AI 生成的 PDF。这次运行展示了工作流程，结论仍需人工复核。",
  ],
];
const figures = ["depth", "strata", "control"],
  captions = [
    "Measurement depth by region|两个脑区的测量深度",
    "Original plot · No points visible|原始分层图 · 无可见数据点",
    "Permutation control|置换对照",
  ];
let step = 0,
  timer = null,
  adjusted = false,
  audio,
  sound = false;
function tone() {
  if (!sound) return;
  const osc = audio.createOscillator(),
    gain = audio.createGain();
  osc.frequency.value = [392, 440, 523, 587, 659, 784, 880, 988, 1047][step];
  osc.type = "triangle";
  gain.gain.setValueAtTime(0.07, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.32);
  osc.connect(gain).connect(audio.destination);
  osc.start();
  osc.stop(audio.currentTime + 0.35);
}
function soundLabel() {
  $("#sound").innerHTML = icon(sound ? "sound" : "muted");
  $("#sound").setAttribute("aria-pressed", sound);
  $("#sound").title = t("Stage sounds|阶段提示音");
  $("#sound").setAttribute("aria-label", $("#sound").title);
}
$("#sound").onclick = () => {
  audio ??= new AudioContext();
  audio.resume();
  sound = !sound;
  soundLabel();
  tone();
};
const activities = [
  [
    "Launch sequence|启动过程",
    "Loading example|载入案例",
    "Study submitted|已提交",
  ],
  [
    "Cell counts|细胞计数",
    "Checking dataset|检查数据",
    "Dataset checked|检查完毕",
  ],
  [
    "Candidate ideas|候选研究思路",
    "Generating ideas|生成中",
    "3 candidates|3 个候选方向",
  ],
  [
    "Preliminary tests|初步实验",
    "Testing ideas|测试中",
    "Idea 01 selected|选定方向 01",
  ],
  [
    "Gad1 detection|Gad1 检出率",
    "Comparing regions|比较脑区",
    "Counts compared|比较完成",
  ],
  [
    "Robustness checks|稳健性检验",
    "Resampling|重采样中",
    "Checks complete|检验完成",
  ],
  [
    "Gap in percentage points|检出率差值（百分点）",
    "Evaluating|评估中",
    "Gap widened|差距扩大",
  ],
  ["Manuscript|论文初稿", "Compiling draft|编译中", "Review complete|已审阅"],
  ["Outputs|研究产物", "Loading files|载入文件", "PDF ready|PDF 已生成"],
];
function detail(label, value, i) {
  return `<div class="readout reveal" style="--delay:${i}"><span>${t(label)}</span><b>${value}</b></div>`;
}
function pair(rows, max) {
  return rows
    .map(
      ([label, value, display], i) =>
        `<div class="measure">${detail(label, display, 0)}<div class="scale"><b style="width:${(100 * value) / max}%"></b></div></div>`,
    )
    .join("");
}
function visual() {
  const candidates = [
    "Depth robustness|深度稳健性",
    "Regional depth decomposition|脑区深度分解",
    "Depth operating curve|深度特征曲线",
  ];
  switch (step) {
    case 0:
      return `<div class="prompt"><b>❯</b> <span class="typed">/example</span></div>${detail("Dataset|数据集", "GSE60361", 1)}${detail("Research engine|科研引擎", "Evolve", 2)}`;
    case 1:
      return `<div class="scan"><div class="cellGrid"></div><b>3,005 ${t("cells|个细胞")}</b></div>${detail("Somatosensory cortex|体感皮层", "1,691", 1)}${detail("Hippocampal CA1|海马 CA1", "1,314", 2)}`;
    case 2:
    case 3:
      return candidates
        .map(
          (title, i) =>
            `<div class="candidate ${step === 2 ? "reveal" : ""}" style="--delay:${i}"><b>0${i + 1}</b>${t(title)}${step === 2 ? "" : `<span class="check">✓</span>`}</div>`,
        )
        .join("");
    case 4:
      return pair(
        [
          ["Cortex · 345 / 1,691|体感皮层 · 345 / 1,691", 20.4, "20.40%"],
          ["CA1 · 251 / 1,314|海马 CA1 · 251 / 1,314", 19.1, "19.10%"],
        ],
        100,
      );
    case 5:
      return `<div class="resample">${Array.from({ length: 32 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>${detail("Bootstrap samples|自助重采样", "1,000", 1)}${detail("Label permutations|标签置换", "200", 2)}`;
    case 6:
      return pair(
        [
          ["Observed|原始差值", 1.3, "+1.30"],
          ["Depth-adjusted|深度调整后", 6.79, "+6.79"],
          ["Stratified estimate|分层估计", 6.27, "+6.27"],
        ],
        8,
      );
    case 7:
      return `<div class="compile"><div class="pageIcon" aria-hidden="true">${[85, 60, 100, 75, 90, 80, 45].map((w, i) => `<i style="width:${w}%;--i:${i}"></i>`).join("")}</div><div>${detail("Figures|图表", "3", 0)}${detail("Pages|页数", "6", 1)}${detail("Automated review|自动审稿", t("Reject|建议拒稿"), 2)}</div></div>`;
    case 8:
      return `<div class="draft"><span aria-hidden="true">${[3, 2, 1].map((n, i) => `<img class="reveal" style="--delay:${i}" alt="" src="study/p-${n}.png">`).join("")}</span><button class="secondary" onclick="view()">${icon("file")}${t("Open manuscript|打开论文初稿")}</button></div>`;
  }
}
// Replay position and illustrative activity use the same pause/resume clock.
// Only completed counts are shown, never interpolated experimental values.
const holdMs = 1000;
let accumulated = 0,
  startedAt = 0,
  stageMs = 0;
function render(playing = timer !== null) {
  all(".node").forEach((b, i) => {
    b.className = "node " + (step === i ? "on" : i < step ? "done" : "");
    b.setAttribute("aria-pressed", step === i);
  });
  $("#step").textContent =
    t("Run replay|任务回放") + "   /   0" + (step + 1) + " – 09";
  $("#title").textContent = t(stages[step][1]);
  $("#summary").textContent = t(stages[step][2]);
  $("#activityTitle").textContent = t(activities[step][0]);
  $("#visual").innerHTML = visual();
  $("#stage").dataset.stage = step;
  $("#prev").disabled = !step;
  $("#next").disabled = step === 8;
  drawState(playing);
}
function position() {
  return Math.min(
    stageMs,
    accumulated + (timer !== null ? performance.now() - startedAt : 0),
  );
}
function drawState(playing = false) {
  const paused = !playing && accumulated > 0;
  const elapsed = position();
  $("#stage").classList.toggle("playingRun", playing);
  $("#stage").classList.toggle("pausedRun", paused);
  const host = $("#stage");
  host.style.setProperty("--elapsed", -elapsed + "ms");
  if (playing || paused) {
    host.style.setProperty("--beat", "1650ms");
    host.style.setProperty("--span", "1200ms");
  } else {
    host.style.setProperty("--beat", "200ms");
    host.style.setProperty("--span", "550ms");
  }
  // Measure once per stage. Resumed animations already include a seek offset.
  if (playing && !stageMs) {
    const ends = $("#visual")
      .getAnimations({ subtree: true })
      .map((a) => a.effect.getComputedTiming().endTime)
      .filter(Number.isFinite);
    stageMs = Math.round(Math.max(0, ...ends)) + holdMs;
  }
  const progress = $(".progress b");
  progress.style.width = (100 * (step + 1)) / 9 + "%";
  progress.getAnimations().forEach((a) => a.cancel());
  if (playing || paused) {
    const a = progress.animate(
      [
        { transform: "scaleX(" + step / (step + 1) + ")" },
        { transform: "scaleX(1)" },
      ],
      stageMs,
    );
    a.currentTime = elapsed;
    if (paused) a.pause();
  }
  $("#activityState").textContent = paused
    ? t("Paused|暂停")
    : t(activities[step][playing && elapsed < stageMs - holdMs ? 1 : 2]);
  const toggle = playing
    ? icon("pause") + t("Pause|暂停")
    : icon("play") +
      (paused
        ? t("Resume|继续播放")
        : step === 8
          ? t("Replay|重新播放")
          : t("Play run|播放回放"));
  $("#toggle").innerHTML = toggle;
  $("#start").innerHTML = toggle;
}
function stopRun() {
  if (timer === null) return;
  accumulated = position();
  clearTimeout(timer);
  timer = null;
  // Capture the paused frame. CSS animations use a negative delay to seek
  // to this frame on resume, including after a language change.
  $("#visual").innerHTML = visual();
  drawState();
}
function move(n, auto = false, resume = false) {
  if (n < 0 || n >= stages.length) return;
  clearTimeout(timer);
  timer = null;
  step = n;
  if (!resume) {
    accumulated = 0;
    stageMs = 0;
  }
  const playing = auto && step < stages.length - 1;
  if (auto) {
    walkthrough.pause();
    tone();
  }
  render(playing);
  if (!playing) return;
  startedAt = performance.now();
  const remaining = stageMs - accumulated;
  const advance = () => move(step + 1, true);
  if (remaining <= holdMs) {
    timer = setTimeout(advance, remaining);
  } else {
    timer = setTimeout(() => {
      $("#activityState").textContent = t(activities[step][2]);
      timer = setTimeout(advance, holdMs);
    }, remaining - holdMs);
  }
}
function scrollMap() {
  $(
    innerWidth <= 800 && innerHeight < 890 ? "#stage" : "#map",
  ).scrollIntoView();
}
function toggleRun() {
  if (timer !== null) {
    stopRun();
    return;
  }
  move(step === 8 ? 0 : step, true, accumulated > 0);
}
$("#toggle").onclick = toggleRun;
$("#start").onclick = () => {
  toggleRun();
  scrollMap();
};
$("#prev").onclick = () => move(step - 1);
$("#next").onclick = () => move(step + 1);
$("#film").addEventListener("play", stopRun);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopRun();
});
function compare(value) {
  adjusted = value;
  all("#switch button").forEach((e, i) =>
    e.setAttribute("aria-pressed", !!i === value),
  );
  $("#number").textContent = (value ? "+6.79" : "+1.30") + t(" pp| 个百分点");
  $("#bar b").style.width = ((value ? 6.79 : 1.3) / 8) * 100 + "%";
  $("#interpret").textContent = value
    ? t(
        "The estimated gap widened after adjusting for molecule and gene counts.|考虑分子总数和检出基因数后，估计差距扩大了。",
      )
    : t(
        "20.40% in the somatosensory cortex versus 19.10% in hippocampal CA1.|体感皮层为 20.40%，海马 CA1 为 19.10%。",
      );
}
all("#switch button").forEach((e, i) => (e.onclick = () => compare(!!i)));
let page = 1,
  figure = -1;
const dlg = $("#viewer");
$("#zoom").onclick = () => $(".sheet").classList.toggle("zoomed");
function showPage() {
  const paper = figure < 0;
  $("#docTitle").textContent = paper
    ? t(
        "AI draft · Conference header is a template · Automated review recommends rejection|AI 初稿 · 会议页眉为模板 · 自动审稿建议拒稿",
      )
    : t(captions[figure]);
  $("#page").src = "study/" + (paper ? "p-" + page : figures[figure]) + ".png";
  $("#page").alt = $("#docTitle").textContent;
  $("#save").href = paper ? "study/manuscript.pdf" : $("#page").src;
  $("#before").disabled = paper ? page === 1 : figure === 0;
  $("#after").disabled = paper ? page === 6 : figure === 2;
  $("#count").textContent = paper ? page + " / 6" : figure + 1 + " / 3";
  $(".sheet").scrollTo(0, 0);
}
function view(index = -1) {
  stopRun();
  walkthrough.pause();
  page = 1;
  figure = index;
  $(".sheet").classList.remove("zoomed");
  showPage();
  dlg.showModal();
}
all(".read").forEach((b) => (b.onclick = () => view()));
$("#before").onclick = () => {
  figure < 0 ? page-- : figure--;
  showPage();
};
$("#after").onclick = () => {
  figure < 0 ? page++ : figure++;
  showPage();
};
$("#close").onclick = () => dlg.close();
dlg.onkeydown = (e) => {
  if (e.key === "ArrowRight") $("#after").click();
  if (e.key === "ArrowLeft") $("#before").click();
};
dlg.onclick = (e) => {
  if (e.target === dlg) dlg.close();
};
function lang() {
  walkthrough.translate();
  document.documentElement.lang = zh ? "zh-CN" : "en";
  $("#zoom").setAttribute("aria-label", t("Toggle zoom|切换缩放"));
  $("#lang b").textContent = zh ? "中文" : "EN";
  all("[data-t]").forEach((e) => (e.textContent = t(e.dataset.t)));
  $("#track").innerHTML = stages
    .map(
      ([name], i) =>
        '<button class="node">' +
        sprite(i) +
        "<span>" +
        t(name) +
        "</span></button>",
    )
    .join("");
  all(".node").forEach(
    (b, i) =>
      (b.onclick = () => {
        walkthrough.pause();
        move(i);
        if (innerWidth <= 800) $("#stage").scrollIntoView();
        else scrollMap();
      }),
  );
  $("#figures").innerHTML = [0, 2]
    .map(
      (i, j) =>
        '<button onclick="view(' +
        i +
        ')"><img loading="lazy" src="study/' +
        figures[i] +
        '.png" alt="">0' +
        (j + 1) +
        " · " +
        t(captions[i]) +
        " ↗</button>",
    )
    .join("");
  for (let [id, label] of Object.entries({
    prev: "Previous stage|上一阶段",
    next: "Next stage|下一阶段",
    before: "Previous page|上一页",
    after: "Next page|下一页",
  }))
    $("#" + id).setAttribute("aria-label", t(label));
  soundLabel();
  render();
  compare(adjusted);
}
function menu(on) {
  $("nav").classList.toggle("open", on);
  $("#menu").setAttribute("aria-expanded", on);
}
$("#menu").onclick = () => menu(!$("nav").classList.contains("open"));
$("#lang").onclick = () => ($("#langs").hidden = !$("#langs").hidden);
all("#langs button").forEach(
  (b) =>
    (b.onclick = () => {
      zh = b.lang === "zh";
      try {
        localStorage.setItem("cellLang", zh ? "zh" : "en");
      } catch {}
      lang();
    }),
);
document.addEventListener("click", (e) => {
  if (!e.target.closest("#lang")) $("#langs").hidden = true;
  if (!e.target.closest("#menu")) menu(false);
  if (e.target.closest('a[href^="#"],summary,#switch')) {
    stopRun();
    walkthrough.pause();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    menu(false);
    $("#langs").hidden = true;
  }
});
function nav() {
  let idx =
    all("main>section").filter((s) => s.getBoundingClientRect().top <= 110)
      .length - 1;
  if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4)
    idx = 3;
  all("nav a").forEach((a, i) => a.classList.toggle("active", idx === i));
}
lang();
nav();
addEventListener("scroll", nav, { passive: true });
