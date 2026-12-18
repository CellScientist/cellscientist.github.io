const copyButton = document.querySelector("#copy");
const feedback = copyButton.querySelector("span");
const citation = document.querySelector("#bib");
let resetFeedback;
copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  clearTimeout(resetFeedback);
  try {
    await navigator.clipboard.writeText(citation.textContent);
    feedback.textContent = "Copied!";
  } catch {
    window.getSelection().selectAllChildren(citation);
    feedback.textContent = "Selected · Copy manually";
  }
  resetFeedback = setTimeout(() => {
    feedback.textContent = "Copy BibTeX";
  }, 3200);
});

const viewer = document.querySelector("#viewer");
if (typeof viewer.showModal === "function") {
  const canvas = viewer.querySelector(".canvas");
  const zoom = document.querySelector("#zoom");
  const picture = document.querySelector(".figure-link img").cloneNode();
  picture.loading = "lazy";

  function setZoom(enlarged) {
    canvas.classList.toggle("enlarged", enlarged);
    zoom.textContent = enlarged ? "Fit to screen" : "Zoom in";
    canvas.scrollTo(0, 0);
  }
  for (const link of document.querySelectorAll(".figure-link, .expand")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (!picture.isConnected) canvas.append(picture);
      viewer.showModal();
      setZoom(window.innerWidth < 740);
    });
  }
  zoom.addEventListener("click", () => setZoom(!canvas.classList.contains("enlarged")));
  picture.addEventListener("click", event => {
    if (canvas.classList.contains("enlarged")) return setZoom(false);
    const x = event.offsetX / picture.clientWidth;
    const y = event.offsetY / picture.clientHeight;
    setZoom(true);
    canvas.scrollTo(x * picture.clientWidth - canvas.clientWidth / 2,
                    y * picture.clientHeight - canvas.clientHeight / 2);
  });
  document.querySelector("#close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => {
    if (event.target === viewer) viewer.close();
  });
}
