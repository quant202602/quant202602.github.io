(() => {
  "use strict";

  const doc = document;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Only one video plays at a time. */
  doc.addEventListener("play", (event) => {
    const target = event.target;
    if (!target || target.tagName !== "VIDEO") return;
    doc.querySelectorAll("video").forEach((video) => {
      if (video !== target && !video.paused) video.pause();
    });
  }, true);

  /* Play overlays on every film and on the reel. */
  doc.querySelectorAll("[data-player]").forEach((shell) => {
    const video = shell.querySelector("video");
    const button = shell.querySelector("[data-play]");
    if (!video || !button) return;

    const setPlaying = (playing) => shell.classList.toggle("is-playing", playing);
    button.addEventListener("click", () => {
      video.play().catch(() => {});
    });
    video.addEventListener("play", () => setPlaying(true));
    video.addEventListener("pause", () => setPlaying(false));
    video.addEventListener("ended", () => setPlaying(false));
  });

  /* Hero button: scroll to the reel and play it (the click allows sound). */
  const watchReel = doc.getElementById("watch-reel-btn");
  const reelWrap = doc.getElementById("reel");
  const reelVideo = doc.getElementById("reel-video");
  if (watchReel && reelVideo) {
    watchReel.addEventListener("click", (event) => {
      event.preventDefault();
      if (reelWrap) {
        reelWrap.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "center",
        });
      }
      window.setTimeout(() => {
        reelVideo.play().catch(() => {});
      }, reduceMotion ? 60 : 420);
    });
  }

  /* Language / voice switches (SÉLUNE, STILLFORM). */
  doc.querySelectorAll(".switch").forEach((group) => {
    const note = group.dataset.noteTarget ? doc.getElementById(group.dataset.noteTarget) : null;
    const targetId = group.dataset.videoTarget;
    const video = targetId ? doc.getElementById(targetId) : null;
    const buttons = group.querySelectorAll("button[data-src]");

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        if (button.classList.contains("is-active")) return;
        buttons.forEach((other) => {
          const active = other === button;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", active ? "true" : "false");
        });
        if (note && button.dataset.note) note.textContent = button.dataset.note;
        if (!video) return;
        const shell = video.closest("[data-player]");
        video.pause();
        video.src = button.dataset.src;
        video.load();
        video.play().catch(() => {});
        if (shell) shell.classList.add("is-playing");
      });
    });
  });

  /* CRISPA vertical hook tabs. */
  const hookVideo = doc.getElementById("hook-video");
  const hookNote = doc.getElementById("hook-note");
  const hookButtons = doc.querySelectorAll("[data-hook-src]");
  if (hookVideo && hookButtons.length) {
    hookButtons.forEach((button) => {
      button.addEventListener("click", () => {
        if (button.classList.contains("is-active")) {
          hookVideo.play().catch(() => {});
          return;
        }
        hookButtons.forEach((other) => {
          const active = other === button;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", active ? "true" : "false");
        });
        if (hookNote && button.dataset.hookNote) hookNote.textContent = button.dataset.hookNote;
        hookVideo.pause();
        hookVideo.src = button.dataset.hookSrc;
        hookVideo.load();
        hookVideo.play().catch(() => {});
      });
    });
  }

  /* Reveal sections on scroll. */
  const revealItems = doc.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.04 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("in"));
  }
})();
