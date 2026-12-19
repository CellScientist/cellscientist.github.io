// Presentation times are independent of the 28-minute study.
const walkthrough = (() => {
  const chapters = [
    [0, "Connect a model|配置模型", "/model"],
    [13, "Ask the guide|向助手提问", "Studio Q&A"],
    [26, "Try an example|选择案例", "/example"],
    [39, "Preview the map|预览科研地图", "/map preview"],
    [72, "Web Studio|Web Studio 网页版", "/web"],
    [109, "Open the draft|打开论文初稿", "Papers · PDF"],
  ];
  const webStart = chapters.find(([, , command]) => command === "/web")[0];
  const fromGuide = location.hash === "#web-studio";
  const film = $("#film"),
    box = $("#movie"),
    scrub = $("#scrub"),
    captions = $("#captions");
  let current = -1,
    readout = "",
    rate = 1,
    pending = fromGuide ? webStart : null,
    startPlay = false,
    userCC = true,
    loading = false,
    url;
  // A chapter link selects a poster and time without downloading the film.
  if (fromGuide) film.poster = "assets/walkthrough-v3.web.png";
  const time = (s) =>
    Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
  function label(id, msg) {
    const b = $(id);
    b.setAttribute("aria-label", t(msg));
    b.title = t(msg);
  }
  function sync() {
    const elapsed = pending ?? film.currentTime;
    const k = chapters.findLastIndex(([x]) => x <= elapsed);
    if (k !== current) {
      current = k;
      all("#chapters button").forEach((b, i) =>
        b.setAttribute("aria-current", i === k ? "step" : "false"),
      );
    }
    $("#elapsed").textContent = time(elapsed);
    scrub.value = elapsed;
    scrub.style.setProperty("--pos", (elapsed / Number(scrub.max)) * 100 + "%");
    scrub.setAttribute("aria-valuetext", time(elapsed));
    const language = zh ? "zh" : "en";
    const cue = demoSubtitles[language].find(
      ([start, end]) => start <= elapsed && elapsed < end,
    );
    const text = cue?.[2] ?? "";
    if (text !== readout) {
      captions.textContent = text;
      readout = text;
    }
    captions.hidden = !userCC || film.ended;
    captions.lang = language;
  }
  function state() {
    const playing = !film.paused || startPlay;
    box.classList.toggle("playing", playing);
    box.classList.toggle("finished", film.ended && !startPlay);
    const glyph = icon(playing ? "pause" : film.ended ? "again" : "play");
    $("#playClip").innerHTML = glyph;
    $("#screenPlay span").innerHTML = glyph;
    for (const id of ["#playClip", "#screenPlay"])
      label(
        id,
        playing
          ? "Pause video|暂停视频"
          : film.ended
            ? "Replay video|重播视频"
            : "Play video|播放视频",
      );
    sync();
  }
  // Leave the MP4 untouched until the visitor presses Play or seeks.
  // GitHub Pages and file URLs use the native player. The local Python
  // preview server lacks Range support, so only it needs a buffered URL.
  const src = $("#videoError a").getAttribute("href");
  function loadVideo() {
    if (film.hasAttribute("src") || loading) return;
    if (["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) {
      loading = true;
      fetch(src)
        .then((r) => {
          if (!r.ok) throw Error(r.status);
          return r.blob();
        })
        .then((blob) => (url = URL.createObjectURL(blob)))
        .catch(() => {})
        .then(() => {
          loading = false;
          film.src = url || src;
          film.load();
          if (startPlay) go();
        });
      return;
    }
    film.src = src;
    film.load();
  }
  function go() {
    loadVideo();
    startPlay = loading;
    if (loading) {
      state();
      return;
    }
    film.play().catch((e) => {
      if (e.name !== "AbortError" && e.name !== "NotAllowedError")
        $("#videoError").hidden = false;
      state();
    });
  }
  function pause() {
    startPlay = false;
    film.pause();
    state();
  }
  function seek(sec, autoplay = false) {
    loadVideo();
    pending = Math.min(Number(scrub.max), Math.max(0, sec));
    box.classList.add("started");
    if (film.readyState >= 1) {
      film.currentTime = pending;
      pending = null;
    }
    if (autoplay) go();
    sync();
  }
  function toggle() {
    if (!film.paused || startPlay) pause();
    else go();
  }
  function full() {
    const on =
      document.fullscreenElement === box || box.classList.contains("enlarged");
    $("#expand").innerHTML = icon(on ? "restore" : "screen");
    label("#expand", on ? "Exit full screen|退出全屏" : "Full screen|全屏");
  }
  function soundButton() {
    $("#muteClip").innerHTML = icon(film.muted ? "muted" : "sound");
    $("#muteClip").setAttribute("aria-pressed", film.muted);
    label(
      "#muteClip",
      film.muted ? "Unmute video|取消静音" : "Mute video|视频静音",
    );
  }
  $("#muteClip").onclick = () => {
    film.muted = !film.muted;
  };
  film.onvolumechange = soundButton;
  function translate() {
    $("#chapters").innerHTML = chapters
      .map(
        ([s, title, cmd], i) =>
          `<button><span class="ordinal">${String(i + 1).padStart(2, "0")}</span><span class="chapterText"><b>${t(title)}</b><code>${cmd}</code></span><time>${time(s)}</time></button>`,
      )
      .join("");
    all("#chapters button").forEach(
      (b, i) =>
        (b.onclick = () => {
          seek(chapters[i][0], true);
          if (box.getBoundingClientRect().top < 72)
            box.scrollIntoView({ block: "center" });
        }),
    );
    current = -1;
    soundButton();
    label("#cc", "English captions|中文字幕");
    $("#cc").setAttribute("aria-pressed", userCC);
    label("#scrub", "Seek video|播放进度");
    label("#rate", "Playback speed|播放速度");
    label(
      "#film",
      "CellScientist CLI and Web Studio walkthrough|CellScientist 命令行与网页版操作演示",
    );
    full();
    state();
  }
  $("#playClip").onclick = $("#screenPlay").onclick = toggle;

  $("#cc").onclick = () => {
    userCC = !userCC;
    $("#cc").setAttribute("aria-pressed", userCC);
    sync();
  };
  $("#rate").onclick = () => {
    const speeds = [1, 1.25, 1.5, 2, 0.75];
    rate = speeds[(speeds.indexOf(rate) + 1) % speeds.length];
    film.playbackRate = rate;
    $("#rate").textContent = rate + "×";
  };
  $("#expand").onclick = async () => {
    if (document.fullscreenElement === box) await document.exitFullscreen();
    else if (box.requestFullscreen) {
      try {
        await box.requestFullscreen();
      } catch {
        box.classList.toggle("enlarged");
      }
    } else box.classList.toggle("enlarged");
    full();
  };
  document.addEventListener("fullscreenchange", full);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      box.classList.remove("enlarged");
      full();
    }
  });
  box.addEventListener("keydown", (e) => {
    if (e.target === scrub) return;
    if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
      e.preventDefault();
      seek((pending ?? film.currentTime) + (e.key === "ArrowRight" ? 5 : -5));
    }
  });
  scrub.oninput = () => seek(+scrub.value);
  film.onloadedmetadata = () => {
    scrub.max = film.duration;
    $("#end").textContent = time(film.duration);
    $("#duration").textContent = time(film.duration).padStart(5, "0");
    film.playbackRate = rate;
    if (pending != null) seek(pending);
  };
  film.ontimeupdate = sync;
  film.onplay = () => {
    box.classList.add("started");
    state();
  };
  film.onpause = film.onended = state;
  film.onerror = () => {
    startPlay = false;
    $("#videoError").hidden = false;
    state();
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  // Browser cue changes also keep the caption band in sync between timeupdates.
  if (window.VTTCue && film.addTextTrack) {
    for (const [lang, cues] of Object.entries(demoSubtitles)) {
      const track = film.addTextTrack(
        "subtitles",
        lang === "en" ? "English" : "简体中文",
        lang,
      );
      track.mode = "hidden";
      for (const [start, end, text] of cues)
        track.addCue(new VTTCue(start, end, text));
      track.oncuechange = sync;
    }
  }
  addEventListener("pagehide", (e) => {
    if (!e.persisted && url) URL.revokeObjectURL(url);
  });
  return { translate, pause };
})();
