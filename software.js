const views = {
  overview: "Start with a question or explore the free research map tour.|从一个研究问题开始，或先体验免费的科研地图导览。",
  review: "Check the dataset, model and API costs before submitting.|提交前核对数据集、模型和 API 费用提示。",
  map: "Follow the study from data checks to the manuscript PDF.|从数据检查到论文 PDF，逐步查看研究进度。",
};

function showView(name) {
  const current = $(".views [data-view='" + name + "']");
  all("[data-view]").forEach((b) => b.setAttribute("aria-pressed", b === current));
  $("#shot").src = "assets/studio/" + name + (zh ? "-zh" : "-en") + ".png";
  $("#shot").alt = "Web Studio · " + current.textContent;
  $("figcaption").textContent = t(views[name]);
  for (const button of [$("#enlarge"), $("#screen")]) {
    button.setAttribute("aria-label", t("Enlarge screenshot|放大截图") + " · " + current.textContent);
  }
}

all("[data-view]").forEach((button) => {
  button.onclick = () => showView(button.dataset.view);
});
$("#enlarge").onclick = $("#screen").onclick = () => {
  $("#viewTitle").textContent = $("#shot").alt;
  $("#viewer img").src = $("#shot").src;
  $("#viewer img").alt = $("#shot").alt;
  $("#viewer").showModal();
  $(".imagePane").scrollTo(0, 0);
};
$("#close").onclick = () => $("#viewer").close();
$("#viewer").onclick = (e) => {
  if (e.target === $("#viewer")) $("#viewer").close();
};

const reference = [
  ["Setup|设置", [
    ["/setup", "Choose a workspace and review settings.|选择工作区并检查配置。"],
    ["/model", "Set the model, endpoint and private API key.|设置文本模型、服务地址和个人 API 密钥。"],
    ["/vlm", "Configure optional image review.|配置可选的图像审阅模型。"],
    ["/status", "Inspect local paths and model settings.|查看本地路径和模型配置。"],
    ["/check", "Check paths and interpreters quickly.|快速检查路径和解释器。"],
    ["/doctor", "Check research dependencies. Allow a few minutes.|检查研究依赖，可能需要几分钟。"],
    ["/lang", "Switch the console and offline manual language.|切换控制台和离线手册语言。"],
    ["/help", "List available console commands.|列出当前版本的控制台命令。"],
  ]],
  ["Studies|研究", [
    ["/demo", "Choose Run for the offline clustering example.|选择运行，试用离线聚类示例。"],
    ["/map preview", "Preview the research map offline.|离线预览科研地图。"],
    ["/example", "Guided mouse brain study. Confirming can incur API fees.|小鼠脑研究示例，确认运行可能产生 API 费用。"],
    ["/new", "Start a study wizard. RUN submits a potentially paid job. Enter alone cancels at confirmation.|新建研究。在确认页输入 RUN 会提交可能付费的任务，直接回车取消。"],
    ["/map latest", "Reopen the latest Evolve map. Press q to leave it running.|查看最近一次 Evolve 的地图。按 q 退出查看，任务继续。"],
    ["/docs topic", "Prepare a research question and input data.|查看如何准备研究问题和输入数据。"],
    ["/tools", "List registered research tools.|列出已注册的科研工具。"],
    ["/exit", "Close the console. Submitted jobs continue.|退出控制台，已提交的任务继续运行。"],
  ]],
  ["Jobs|任务", [
    ["/jobs", "Show the eight most recent runs and their IDs.|列出最近八次运行及其编号。"],
    ["/logs latest", "Read the last 40 log lines of the newest run.|查看最新任务的最后 40 行日志。"],
    ["/results latest", "Locate the latest output folder, including demo runs.|查看最新输出目录，示例也计入运行记录。"],
    ["/logs RUN_ID", "Inspect one job by its full ID.|按完整任务编号查看日志。"],
    ["/results RUN_ID", "Locate a specific output folder.|定位指定任务的输出目录。"],
    ["/docs jobs", "Read the guide to monitoring and cancelling jobs.|阅读任务监控和取消说明。"],
  ]],
  ["Web Studio", [
    ["/web", "Start the private service or renew your one-time link.|启动私人网页服务，或获取新的一次性链接。"],
    ["/web status", "Check if Web Studio is running.|查看网页服务状态。"],
    ["/web stop", "Sign browsers out and stop the service. Jobs continue.|退出浏览器会话并停止服务，研究任务继续。"],
    ["/docs web", "Read the offline SSH and browser instructions.|查看 SSH 和浏览器离线使用说明。"],
  ]],
  ["Linux shell", [
    ["./cell-scientist web", "Start Web Studio from the shell.|从终端启动网页服务。"],
    ["./cell-scientist web status", "Check the browser service.|检查网页服务状态。"],
    ["./cell-scientist web stop", "Stop Web Studio. Submitted jobs continue.|停止网页服务，已提交的任务继续运行。"],
    ["./cell-scientist jobs", "List jobs from another terminal.|从另一个终端查看任务。"],
    ["./cell-scientist logs RUN_ID --lines 80 --follow", "Follow logs. Ctrl+C ends the log view.|持续查看日志。Ctrl+C 停止查看。"],
    ["./cell-scientist results RUN_ID", "Find output files for this job.|定位该任务的输出文件。"],
    ["./cell-scientist run --help", "Inspect workflow options. Direct submissions can incur fees immediately.|查看工作流参数。直接提交工作流可能立即产生费用。"],
    ["./cell-scientist cancel RUN_ID", "Verify the ID first. Cancelling may leave incomplete outputs.|取消前核对编号。取消后可能留下不完整文件。"],
  ]],
];

let active = 0;
const search = $("#search");
const copyIcon = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2"/></svg>';
let noticeTimer;
function addCopy(block) {
  const code = block.querySelector("code");
  const button = document.createElement("button");
  button.className = "copy";
  button.innerHTML = copyIcon;
  button.title = t("Copy command|复制命令");
  button.setAttribute("aria-label", button.title + " " + code.textContent);
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      $("#notice").textContent = t("Command copied|已复制命令");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      $("#notice").textContent = t("Command selected. Copy it manually.|已选中命令，请手动复制。");
    }
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { $("#notice").textContent = ""; }, 2100);
  };
  block.querySelector(".copy")?.remove();
  block.append(button);
}

function renderCommands() {
  const query = search.value.trim().toLowerCase();
  const list = $("#commands");
  list.replaceChildren();
  reference.forEach(([label, entries], index) => {
    $("#groups").children[index].setAttribute("aria-pressed", !query && index === active);
    if (!query && index !== active) return;
    for (const [cmd, help] of entries) {
      if (query && !(label + " " + cmd + " " + help).toLowerCase().includes(query)) continue;
      const item = document.createElement("div");
      item.innerHTML = "<div><code></code><p></p></div>";
      item.querySelector("code").textContent = cmd;
      item.querySelector("p").textContent = t(help);
      addCopy(item);
      list.append(item);
    }
  });
  $("#empty").hidden = list.childElementCount > 0;
}
search.oninput = renderCommands;
reference.forEach(([label], index) => {
  const b = document.createElement("button");
  b.dataset.t = label.includes("|") ? label : label + "|" + label;
  b.onclick = () => {
    search.value = "";
    active = index;
    renderCommands();
  };
  $("#groups").append(b);
});

function language() {
  $("#notice").textContent = "";
  document.documentElement.lang = zh ? "zh-CN" : "en";
  document.title = "CellScientist · " + t("Web Studio & Linux CLI guide|网页版与命令行使用指南");
  $("#lang b").textContent = zh ? "中文" : "EN";
  $("#lang").setAttribute("aria-label", t("Language|语言"));
  $("#menu").setAttribute("aria-label", t("Menu|菜单"));
  $(".imagePane").setAttribute("aria-label", t("Scrollable screenshot|可滚动查看截图"));
  $("#close").setAttribute("aria-label", t("Close|关闭"));
  search.placeholder = t("Search all commands…|搜索全部命令…");
  search.setAttribute("aria-label", search.placeholder);
  all("[data-t]").forEach((e) => { e.textContent = t(e.dataset.t); });
  all(".snippet").forEach(addCopy);
  showView($('[data-view][aria-pressed="true"]').dataset.view);
  renderCommands();
}

function menus(open) {
  $("nav").classList.toggle("open", open === "nav");
  $("#langs").hidden = open !== "lang";
  $("#lang").setAttribute("aria-expanded", open === "lang");
  $("#menu").setAttribute("aria-expanded", open === "nav");
}
document.addEventListener("click", (e) => {
  if (e.target.closest("#lang") && $("#langs").hidden) return menus("lang");
  if (e.target.closest("#menu") && !$("nav").classList.contains("open")) return menus("nav");
  menus();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menus();
});
all("#langs button").forEach((b) => {
  b.onclick = () => {
    zh = b.lang === "zh";
    try { localStorage.setItem("cellLang", zh ? "zh" : "en"); } catch {}
    language();
  };
});
function updateNav() {
  const areas = all("main > section");
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
  const area = bottom ? areas.at(-1) : areas.filter((s) => s.getBoundingClientRect().top <= 110).at(-1);
  all("nav a").forEach((a) => a.classList.toggle("active", a.hash === "#" + area?.id));
}
function openInstall() {
  if (location.hash === "#install") $("#install").open = true;
}
$(".hint").onclick = () => { $("#install").open = true; };
language();
openInstall();
updateNav();
addEventListener("hashchange", openInstall);
addEventListener("scroll", updateNav, { passive: true });
addEventListener("resize", updateNav);
