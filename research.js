const pathSteps = [
  [
    0,
    "Question|研究问题",
    "Start with a question|从问题出发",
    "Each system receives a broad topic paired with data. CellScientist examines what the dataset contains before proposing an analysis.|系统从主题与配套数据出发。CellScientist 先检查数据中实际记录了什么，再提出分析思路。",
    "After influenza, is the apparent recovery of lung tissue due to changes inside cells or a shift in which cells are present?|流感后，肺组织表现出的恢复来自细胞内部变化，还是不同细胞所占比例发生了变化？",
    19,
  ],
  [
    2,
    "Priors|生物学先验",
    "Bring in domain knowledge|引入领域知识",
    "The agent retrieves biological background, literature, established workflows and tool constraints. These inform both the questions it asks and the methods it chooses.|系统检索生物学背景、文献、常用分析流程和工具限制。这些信息会影响研究问题与方法的选择。",
    "The study tracks a five-gene score for the normal function of alveolar macrophages. A change in their abundance could alter that score.|研究用五个基因衡量肺泡巨噬细胞的稳态。该类细胞数量的改变也可能影响评分。",
    19,
  ],
  [
    1,
    "Alignment|语义对齐",
    "Check the proposed comparison|检查比较是否合理",
    "A research contract specifies the unit of analysis, the quantity to estimate and the controls. The system checks the proposal against the data and the question.|研究约定明确分析单位、待估计的量和对照。系统对照数据与问题检查方案。",
    "123,154 cells come from just 25 mice. The analysis groups myeloid counts by mouse so that thousands of cells do not become thousands of independent replicates.|123,154 个细胞来自 25 只小鼠。研究按小鼠汇总髓系细胞计数，避免把同一只小鼠的细胞当作独立重复。",
    19,
  ],
  [
    3,
    "Experiments|实验",
    "Run and refine the analysis|执行并改进分析",
    "The search compares candidate implementations, checks their outputs and revises the promising ones. Each later stage reads saved outputs from earlier steps.|系统比较候选实现，检查运行产物，再改进有希望的方案。后续阶段读取前面保留的结果。",
    "Three regressions compare recovery stage alone, cell composition alone and both together. Their differences isolate the contribution of stage.|分别拟合只含恢复阶段、只含细胞组成、同时包含两者的三组模型，用差值估计阶段的独立贡献。",
    19,
  ],
  [
    5,
    "Validation|验证",
    "Try to challenge the result|尝试推翻结果",
    "Resampling checks stability. Negative controls test alternative explanations. Sensitivity analyses check whether other reasonable choices change the answer.|重采样检验稳定性，阴性对照检验其他解释，敏感性分析检查结论是否随分析选择而改变。",
    "The lung study used 1,000 donor bootstrap samples, shuffled stage labels, housekeeping genes and 47 sensitivity checks.|肺部研究使用了 1,000 次供体重采样、阶段标签置换、管家基因对照及 47 项敏感性检查。",
    19,
  ],
  [
    6,
    "Evidence|证据",
    "Trace claims to the underlying results|回溯结论所依据的结果",
    "The agent assembles analysis records, figures, references and checks into an evidence package for writing. Readers can inspect what was measured and which claims the data support.|系统整理分析记录、图表、参考文献和检查结果，供论文写作使用。读者可核对具体测量和结论。",
    "The unique variance explained by recovery stage fell to 0.80% after accounting for cell composition. This association alone cannot establish a repair mechanism.|考虑细胞组成后，恢复阶段的独立解释率降至 0.80%。这种关联本身无法确立修复机制。",
    20,
  ],
  [
    8,
    "Manuscript|论文",
    "Inspect the actual manuscript|查看原始论文",
    "The preprint includes three generated manuscripts after the methods, comparative evaluation and detailed case studies. You can open each one at its original page.|完整预印本在方法、比较评测和详细案例之后，附上了三篇生成论文。每篇都可以直接跳转到原始页面。",
    "Read the lung study from page 34, the kidney study from page 42 or the ALS study from page 50. These are AI-generated research examples.|肺部案例从第 34 页开始，肾脏案例从第 42 页开始，ALS 案例从第 50 页开始。这些是 AI 生成的研究示例。",
    34,
  ],
];
const systems = [
  "CellScientist · Gemini",
  "CellScientist · GPT",
  "OpenScientist",
  "AI Scientist · Gemini",
  "AI Scientist · GPT",
];
const table = [
  [6.47, 5.27, 6.13, 7.7, 5.28, 6.72, 7.03, 7.13],
  [6.24, 4.27, 6.35, 7.87, 3.87, 6.05, 7.52, 7.75],
  [5.42, 4.13, 5.67, 6.82, 4.8, 4.42, 6.4, 5.73],
  [4.85, 4.13, 4.17, 6.68, 3.93, 5.13, 4.95, 4.97],
  [4.73, 3.58, 5.13, 6.12, 3.1, 5.15, 5.77, 4.23],
];
const metrics = [
  "Composite|综合分",
  "Novelty|新颖性",
  "Soundness|严谨性",
  "Clarity|清晰度",
  "Significance|意义",
  "Reproducibility|可复现性",
  "Design coherence|设计一致性",
  "Traceability|可追溯性",
];
const notes = [
  "The two CellScientist variants have the highest means. Their 0.23-point gap is inconclusive across topics.|两种 CellScientist 配置均分居前。二者相差 0.23 分，跨主题比较尚不能判定谁更好。",
  "The Gemini variant has a one-point lead over the GPT variant for originality.|在新颖性上，Gemini 版比 GPT 版高 1 分。",
  "The automated judge rated GPT highest for the rigor of the analysis.|自动评审在分析严谨性上给 GPT 版最高分。",
  "Both variants scored above 7.5 for how clearly the papers explain the work.|两种配置在表述清晰度上都超过 7.5 分。",
  "OpenScientist outscored CellScientist with GPT on significance, even though it trailed on the composite.|OpenScientist 的综合分较低，但在研究意义上高于 CellScientist 的 GPT 版。",
  "Gemini scored 6.72 for reproducibility. OpenScientist scored 4.42 on the same scale.|Gemini 版可复现性得分 6.72，同一尺度下 OpenScientist 为 4.42。",
  "The GPT variant led on whether the design fits the research question.|在实验设计是否契合研究问题上，GPT 版得分最高。",
  "This dimension asks whether a reader can trace the conclusions back to the data. The GPT variant scored 7.75.|这一维度评价读者能否从结论追溯到数据。GPT 版得分 7.75。",
];
const models = [
  "Full system|完整系统",
  "No alignment|移除对齐",
  "No priors|移除先验",
  "AI Scientist v2|AI Scientist v2",
];
let phase = 0,
  metric = 0,
  model = 0,
  fail = 0,
  study = 0,
  setting = 0,
  selected = 0,
  page = 1;
function tabs(id, labels, index, change) {
  const parent = $(id);
  parent.innerHTML = labels
    .map((l, i) => `<button aria-pressed="${i === index}">${t(l)}</button>`)
    .join("");
  [...parent.children].forEach(
    (b, i) =>
      (b.onclick = () => {
        change(i);
        $(id).children[i].focus({ preventScroll: true });
      }),
  );
}
function pipeline() {
  $("#track").innerHTML = pathSteps
    .map(
      ([n, label], i) =>
        `<button class="node ${i === phase ? "on" : i < phase ? "done" : ""}" aria-pressed="${i === phase}">${sprite(n)}<span>${t(label)}</span></button>`,
    )
    .join("");
  all(".node").forEach(
    (b, i) =>
      (b.onclick = () => {
        phase = i;
        pipeline();
        $(".node.on").focus({ preventScroll: true });
        if (innerWidth < 760) $("#pipeline").scrollIntoView();
      }),
  );
  const [, , title, body, example, p] = pathSteps[phase];
  $("#phase").textContent = "0" + (phase + 1) + " / 07";
  $("#phaseTitle").textContent = t(title);
  $("#phaseText").textContent = t(body);
  $("#example").textContent = t(example);
  $("#continue").textContent =
    phase < 6 ? t("Next step →|下一步 →") : t("Explore cases ↓|探索案例 ↓");
  $("#pipeline [data-page]").dataset.page = p;
}
$("#continue").onclick = () => {
  if (phase === 6) {
    location.hash = "cases";
    return;
  }
  phase++;
  pipeline();
};
function bar(label, score, width, color = 0) {
  return `<div class="comparison"><div class="row"><span>${label}</span><strong>${score}</strong></div><div class="meter"><div class="c${color}" style="width:${width}%"></div></div></div>`;
}
function ablate() {
  tabs("#ablation", models, model, (i) => {
    model = i;
    ablate();
  });
  const values = [6.31, 4.88, 5.59, 3.8];
  $("#abResult").innerHTML =
    values
      .map(
        (v, i) =>
          `<div class="${i !== model ? "dim" : ""}">${bar(t(models[i]), v.toFixed(2), 10 * v, i)}</div>`,
      )
      .join("") +
    "<p>" +
    t(
      [
        "Full model in a separate ablation experiment. Its score is distinct from Table 1.|这是单独的消融实验，完整系统得分与表 1 的主实验分开统计。",
        "−1.43 points. Traceability dropped the most, by 1.95 points.|综合分下降 1.43 分。可追溯性降幅最大，下降 1.95 分。",
        "−0.72 points. Reproducibility and traceability each fell by 0.90.|综合分下降 0.72 分。可复现性和可追溯性各下降 0.90 分。",
        "A separate baseline, 2.51 points below the full model. It completed 12 of 100 attempts.|独立基线比完整模型低 2.51 分。在 100 次尝试中完成 12 次。",
      ][model],
    ) +
    "</p>";
}
function compare() {
  tabs("#metrics", metrics, metric, (i) => {
    metric = i;
    compare();
  });
  const order = [0, 1, 2, 3, 4].sort(
    (a, b) => table[b][metric] - table[a][metric],
  );
  $("#scores").innerHTML = order
    .map((i) =>
      bar(systems[i], table[i][metric].toFixed(2), 10 * table[i][metric], i),
    )
    .join("");
  const best = order[0];
  $("#insight").innerHTML =
    `<div class="eyebrow">${t(metrics[metric])} · ${systems[best]}</div><strong>${table[best][metric].toFixed(2)} <small>/ 10</small></strong><p>${t(notes[metric])}</p>`;
}
$("#export").onclick = () => {
  const csv = [
    ["System", ...metrics.map((m) => m.split("|")[0])],
    ...systems.map((s, i) => [s, ...table[i]]),
  ]
    .map((r) => r.join(","))
    .join("\n");
  const a = document.createElement("a");
  a.href = "data:text/csv;charset=utf-8," + encodeURIComponent(csv);
  a.download = "CellScientist-Table1-means.csv";
  a.click();
};
function failures() {
  tabs(
    "#failTabs",
    ["CellScientist|CellScientist", "AI Scientist v2|AI Scientist v2"],
    fail,
    (i) => {
      fail = i;
      failures();
    },
  );
  const v = fail ? [2.3, 45.3, 8.1, 23.3, 20.9, 0] : [0, 5.3, 0, 0, 89.5, 5.3];
  $("#failChart").innerHTML = [
    "Scheduling|调度",
    "Idea and contract|想法和研究约定",
    "Execution|执行",
    "Analysis|分析",
    "Review and writing|评审和写作",
    "PDF delivery|PDF 交付",
  ]
    .map((s, i) => bar(t(s), v[i] + "%", v[i], fail))
    .join("");
}
const studies = [
  [
    "Lung recovery|肺部恢复",
    "25 mice · 123,154 cells|25 只小鼠 · 123,154 个细胞",
    "Does recovery stage still explain the signal?|恢复阶段还能解释多少变化？",
    "Compare the variance in a macrophage gene score explained by stage alone with the unique contribution of stage after accounting for myeloid composition.|比较恢复阶段对巨噬细胞基因评分的解释率，以及考虑髓系细胞组成后阶段独立贡献的比例。",
    ["Stage alone|仅阶段", "After adjustment|调整后"],
    [72.65, 0.8],
    [
      "Stage explains most of the variance before accounting for composition.|未考虑细胞组成时，阶段能解释大部分变异。",
      "The unique contribution shrinks by 98.9%. This is an association in a mouse atlas, not a causal repair mechanism.|阶段独立贡献相对缩小 98.9%。这是小鼠图谱中的关联，不能确立修复机制。",
    ],
    20,
    34,
  ],
  [
    "Kidney zonation|肾脏分区",
    "8 donors · 47,056 spots|8 名供体 · 47,056 个位点",
    "What separates cortex and medulla?|肾皮质和髓质的差异来自哪里？",
    "The source study decomposes the distance between regions into contributions from changing cell proportions and differences within cell lineages.|原始案例把区域间的距离分成两部分，一部分来自细胞比例变化，另一部分来自同一谱系内部差异。",
    ["Composition|细胞组成", "Within lineage|谱系内部"],
    [9.25, 90.75],
    [
      "Composition accounts for a small share of the donor-balanced distance.|在供体等权平均的距离中，细胞组成只占较小一部分。",
      "The remaining 90.75% is assigned to within-lineage differences by this decomposition.|按这种分解方法，其余 90.75% 归入谱系内部差异。",
    ],
    22,
    42,
  ],
  [
    "ALS spinal cord|ALS 脊髓",
    "12 donors · 62,711 nuclei|12 名供体 · 62,711 个细胞核",
    "Do two estimates agree?|两种估计是否一致？",
    "The study compares a tissue signal after removing predicted composition effects with changes measured within cell populations across 29,230 genes.|研究对 29,230 个基因进行比较，一边是剔除预测组成影响后的组织信号，另一边是细胞群内部变化。",
    ["Observed|原始估计", "Sensitivity median|敏感性分析中位数"],
    [0.8869, 0.856],
    [
      "The two gene rankings are strongly correlated. This does not establish causation.|两个基因排序高度相关，不能据此推断因果。",
      "The median rank correlation stays high across 26 analysis specifications.|在 26 种分析设定下，秩相关系数的中位数仍较高。",
    ],
    24,
    50,
  ],
];
function cases() {
  tabs(
    "#caseTabs",
    studies.map((a) => a[0]),
    study,
    (i) => {
      study = i;
      setting = 0;
      cases();
    },
  );
  const [, meta, title, body, options, values, text, resultsPage, original] =
    studies[study];
  const p = setting ? resultsPage : resultsPage - 1;
  const value = values[setting],
    corr = study === 2;
  $("#caseContent").innerHTML =
    `<div><div class="eyebrow">${t(meta)}</div><h3>${t(title)}</h3><p>${t(body)}</p><div class="actions"><button class="link" data-page="${p}">${zh ? "结果 · 第 " + p + " 页" : "Results · p. " + p} ↗</button><button class="link" data-page="${original}">${t("Manuscript|原稿")} ↗</button></div></div>
 <div class="inset"><div class="tabs" id="setting"></div><div aria-live="polite"><strong>${corr ? "ρ = " + value : value.toFixed(2) + "%"}</strong>
 <div class="meter ${corr ? "corr" : ""}"><div class="c${setting}" style="width:${corr ? value * 50 : value}%"></div></div><div class="row"><small>${corr ? "−1" : "0%"}</small>${corr ? "<small>0</small>" : ""}<small>${corr ? "1" : "100%"}</small></div><p>${t(text[setting])}</p></div></div>` +
    (study === 1
      ? `<div class="note"><button class="link" data-page="8">${t("Main text · p. 8|正文第 8 页")} ↗</button> ${t("The mean compositional share across eight equally weighted donors was 9.25% (95% CI 6.56%–11.75%, 1,000 donor bootstrap resamples).|8 名供体等权平均后，细胞组成贡献为 9.25%（供体层面重采样 1,000 次，95% 置信区间为 6.56%–11.75%）。")}</div>`
      : "");
  tabs("#setting", options, setting, (i) => {
    setting = i;
    cases();
  });
}
const topics = [
  "Lung recovery|肺部恢复",
  "Lung compartments|肺部细胞群",
  "LUAD histology|肺腺癌组织学",
  "LUAD transfer|肺腺癌跨供体分析",
  "TNBC treatment|三阴性乳腺癌治疗",
  "TNBC heterogeneity|三阴性乳腺癌异质性",
  "Kidney zonation|肾脏分区",
  "Kidney sections|肾脏切片",
  "Ovarian aging|卵巢衰老",
  "Ovarian physiology|卵巢生理",
  "Brain aging|脑衰老",
  "Microglial aging|小胶质细胞衰老",
  "Down syndrome|唐氏综合征",
  "Cortical development|皮质发育",
  "SLE|系统性红斑狼疮",
  "SMC perturbation|平滑肌细胞扰动",
  "ALS spinal cord|ALS 脊髓",
  "ALS assays|ALS 测量方法",
  "Neural crest|神经嵴",
  "PBMC structure|外周血单个核细胞",
];
const escapeHTML = (str) =>
  str.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function gallery() {
  const q = $("#search").value.trim().toLowerCase();
  const matches = topics
    .map((s, i) => i)
    .filter((i) =>
      (topics[i] + papers[i].id + " " + papers[i].title)
        .toLowerCase()
        .includes(q),
    );
  if (!matches.includes(selected)) selected = matches[0];
  $("#list").innerHTML = matches
    .map(
      (i) =>
        '<button aria-pressed="' +
        (i === selected) +
        '"><b>' +
        papers[i].id +
        "</b> " +
        t(topics[i]) +
        "</button>",
    )
    .join("");
  all("#list button").forEach(
    (btn, j) =>
      (btn.onclick = () => {
        selected = matches[j];
        gallery();
        $("#list [aria-pressed=true]").focus({ preventScroll: true });
        if (innerWidth < 760) $("#entry").scrollIntoView();
      }),
  );
  const row = papers[selected];
  if (!row) {
    $("#entry").textContent = t(
      "No matches. Clear your search to see all 20 topics.|未找到匹配项，请清空搜索查看全部主题。",
    );
    return;
  }
  $("#entry").innerHTML =
    '<div class="eyebrow">' +
    row.id +
    " · Gemini</div><h3>" +
    escapeHTML(row.title) +
    "</h3><p>" +
    escapeHTML(row.why) +
    "</p><p><b>" +
    t("Caveat|局限") +
    " · </b>" +
    escapeHTML(row.limit) +
    '</p><a class="link" target="_blank" rel="noopener" href="research/examples/' +
    row.id +
    '.pdf">' +
    t("Open generated paper ↗|查看生成论文 ↗") +
    "</a>";
}
$("#search").oninput = () => {
  gallery();
  $("#list").scrollTop = 0;
};
const chapters = {
  1: "Preprint|预印本",
  4: "Method|方法",
  6: "Results|结果",
  9: "Ablation & failures|消融与失败分析",
  10: "Related work & conclusion|相关工作与结论",
  14: "Datasets|数据集",
  16: "Protocol|评测协议",
  17: "Table 5 & topics|表 5 与主题",
  18: "Research contract|研究约定",
  19: "Case studies|案例",
  25: "Prompts|提示词",
  34: "Lung|肺部",
  42: "Kidney|肾脏",
  50: "ALS|肌萎缩侧索硬化",
};
const pageCount = Number($("#pg").max);
const viewer = $("#viewer");
function turn(num) {
  page = Math.max(1, Math.min(pageCount, Math.round(+num || page)));
  $("#pg").value = page;
  $("#chapters").value = Object.keys(chapters)
    .filter((n) => n <= page)
    .at(-1);
  $("#page").src = "research/pages/p-" + String(page).padStart(2, "0") + ".jpg";
  $("#page").alt = t("Preprint page |预印本第 ") + page;
  $(".sheet").scrollTo(0, 0);
  $("#before").disabled = page === 1;
  $("#after").disabled = page === pageCount;
}
$("#pg").onchange = (e) => turn(e.target.value);
$("#pg").onkeydown = (e) => {
  if (e.key === "Enter") turn(e.target.value);
};
$("#chapters").onchange = (e) => turn(e.target.value);
$("#before").onclick = () => turn(page - 1);
$("#after").onclick = () => turn(page + 1);
$("#zoom").onclick = () => $(".sheet").classList.toggle("zoomed");
viewer.onkeydown = (e) => {
  if (e.target.matches("input,select")) return;
  if (e.key === "ArrowRight") turn(page + 1);
  if (e.key === "ArrowLeft") turn(page - 1);
};
$("#close").onclick = () => viewer.close();
viewer.onclick = (e) => {
  if (e.target === viewer) viewer.close();
};
$("#bib").textContent = `@misc{sun2026cellscientist,
  title = {${document.title}},
  author = {Sun, Yuyang and Ju, Tianjie and Wang, Xiaotian and Fei, Hao},
  year = {2026},
  note = {Preprint, December 18}
}`;
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("#bib").textContent);
    $("#copy").textContent = t("Copied ✓|已复制 ✓");
  } catch {
    window.getSelection().selectAllChildren($("#bib"));
    $("#copy").textContent = t(
      "Selected. Press Ctrl/Cmd+C|内容已选中，请按 Ctrl/Cmd+C",
    );
  }
};
// Table 5 uses the unrounded topic means from the paper.
const pairs = [
  [0, 1, 0.23, -0.32, 0.74, 12],
  [0, 2, 1.04, 0.5, 1.53, 15],
  [1, 2, 0.81, 0.45, 1.11, 19],
  [0, 3, 1.61, 1.24, 1.94, 19],
  [1, 4, 1.51, 1.03, 1.97, 19],
];
$("#pair").innerHTML = pairs
  .map(
    ([a, b], i) =>
      '<option value="' +
      i +
      '">' +
      systems[a] +
      " − " +
      systems[b] +
      "</option>",
  )
  .join("");
function interval() {
  const [a, b, d, lo, hi, n] = pairs[$("#pair").value];
  const pos = (x) => (100 * (x + 0.5)) / 2.5;
  $("#interval").innerHTML =
    `<h3>+${d.toFixed(2)} <small>95% CI [${lo.toFixed(2)}, ${hi.toFixed(2)}]</small></h3>
 <div class="axis"><span style="left:${pos(lo)}%;width:${pos(hi) - pos(lo)}%"></span><b style="left:${pos(d)}%"></b></div><div class="row"><small>−0.5</small><small>0</small><small>+0.5</small><small>+1</small><small>+1.5</small><small>+2</small></div>
 <p>${systems[a]} ${zh ? "在 20 个主题中有 " + n + " 个得分更高。" : "scored higher on " + n + " of 20 topics. "}${lo < 0 ? t("The interval crosses zero. There is no clear overall winner.|区间跨过零，无法判断哪个模型整体更好。") : t("The entire interval is above zero.|区间完全高于零。")}</p>`;
}
$("#pair").onchange = interval;
function render() {
  interval();
  document.documentElement.lang = zh ? "zh-CN" : "en";
  $("#lang b").textContent = zh ? "中文" : "EN";
  all("[data-t]").forEach((e) => (e.textContent = t(e.dataset.t)));
  $("#chapters").innerHTML = Object.entries(chapters)
    .map(
      ([n, s]) => '<option value="' + n + '">' + n + " · " + t(s) + "</option>",
    )
    .join("");
  $("#search").placeholder = t("Search 20 topics…|搜索 20 个主题…");
  pipeline();
  ablate();
  compare();
  failures();
  cases();
  gallery();
}
function menu(open) {
  $("nav").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", open);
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
      render();
    }),
);
document.addEventListener("click", (e) => {
  if (!e.target.closest("#lang")) $("#langs").hidden = true;
  if (!e.target.closest("#menu")) menu(false);
  const target = e.target.closest("[data-page]");
  if (target) {
    $(".sheet").classList.remove("zoomed");
    turn(target.dataset.page);
    viewer.showModal();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    menu(false);
    $("#langs").hidden = true;
  }
});
function highlight() {
  let i =
    all("main>section").filter((s) => s.getBoundingClientRect().top <= 110)
      .length - 1;
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 4) i = 5;
  all("nav a").forEach((a, j) => a.classList.toggle("active", i === j));
}
render();
highlight();
addEventListener("scroll", highlight, { passive: true });
