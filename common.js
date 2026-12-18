const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const icons = {
  back: "M20 12H4m7-7-7 7 7 7",
  screen: "M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4",
  restore: "M4 8h4V4m8 0v4h4M8 20v-4H4m12 4v-4h4",
  list: "M9 5h12M9 12h12M9 19h12M3 5h.5M3 12h.5M3 19h.5",
  console: "M4 5l7 7-7 7m9 0h7",
  again: "M3 4v6h6m-6 0a9 9 0 1 1 2 8",
  arrowDown: "M12 4v16m-7-7 7 7 7-7",
  globe:
    "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20",
  menu: "M3 6h18M3 12h18M3 18h18",
  play: "M5 3L20 12 5 21Z",
  pause: "M5 4h4v16H5zM15 4h4v16h-4z",
  down: "M5 9l7 7 7-7",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  file: "M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h5",
  map: "M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  muted: "M3 9h4l5-4v14l-5-4H3zM17 10l5 5m0-5-5 5",
  sound: "M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 5q7 7 0 14",
};
function icon(k) {
  return (
    '<i><svg aria-hidden="true" viewBox="0 0 24 24" fill="' +
    (["play", "pause"].includes(k) ? "currentColor" : "none") +
    '" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="' +
    icons[k] +
    '"/></svg></i>'
  );
}
all("[data-i]").forEach((i) => (i.outerHTML = icon(i.dataset.i)));
if ($("#stars"))
  for (let i = 1; i < 70; i++) {
    const x = (i * 37.3) % 100,
      y = (i * i * 7.33) % 100;
    if (
      (x > 4 && x < 50 && y > 11 && y < 89) ||
      (x > 61 && x < 79 && y > 17 && y < 57)
    )
      continue;
    let star = document.createElement("span");
    star.style.cssText =
      "left:" + x + "%;top:" + y + "%;animation-delay:-" + i * 0.73 + "s";
    if (i % 6 === 0) star.className = "plus";
    $("#stars").append(star);
  }
let zh = false;
try {
  zh = localStorage.getItem("cellLang") === "zh";
} catch {}
const t = (str) => str.split("|")[zh ? 1 : 0];
