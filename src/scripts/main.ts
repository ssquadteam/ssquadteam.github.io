const $ = <T extends Element>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];
const motion = document.documentElement.classList.contains("motion");

// Typewriter captions: wrap each character so CSS can stagger them in.
$$<HTMLElement>("[data-type]").forEach((el) => {
  const text = el.textContent ?? "";
  el.setAttribute("aria-label", text);
  el.replaceChildren(
    ...[...text].map((c, i) => {
      const s = document.createElement("span");
      s.className = "ch";
      s.setAttribute("aria-hidden", "true");
      s.style.setProperty("--i", String(i));
      s.textContent = c;
      return s;
    }),
  );
});

// Panels ink in as they enter the viewport.
const revealer = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("in");
      revealer.unobserve(e.target);
    }
  },
  { rootMargin: "0px 0px -12% 0px" },
);
$$("[data-reveal]").forEach((el) => (motion ? revealer.observe(el) : el.classList.add("in")));

// Scroll-driven scenes: each sticky stage gets --p from 0 to 1 across its scroll length.
type Scene = { el: HTMLElement; steps: HTMLElement[]; track?: HTMLElement };
const scenes: Scene[] = $$<HTMLElement>("[data-scene]").map((el) => ({
  el,
  steps: $$<HTMLElement>("[data-at]", el),
  track: el.hasAttribute("data-track") ? $<HTMLElement>(".track", el) ?? undefined : undefined,
}));
const bar = $<HTMLElement>(".progress");

function measure() {
  for (const s of scenes) {
    if (!s.track) continue;
    const dist = Math.max(0, s.track.scrollWidth - window.innerWidth);
    s.el.style.setProperty("--dist", `${dist}px`);
  }
}

let queued = false;
function frame() {
  queued = false;
  const vh = window.innerHeight;
  for (const s of scenes) {
    const r = s.el.getBoundingClientRect();
    const span = r.height - vh;
    const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
    s.el.style.setProperty("--t", p.toFixed(4));
    for (const step of s.steps) step.classList.toggle("on", p >= Number(step.dataset.at));
  }
  const max = document.documentElement.scrollHeight - vh;
  bar?.style.setProperty("--read", String(max > 0 ? window.scrollY / max : 0));
}
const tick = () => {
  if (!queued) {
    queued = true;
    requestAnimationFrame(frame);
  }
};

if (motion) {
  measure();
  frame();
  addEventListener("scroll", tick, { passive: true });
  addEventListener("resize", () => {
    measure();
    tick();
  });
  addEventListener("load", () => {
    measure();
    tick();
  });
} else {
  scenes.forEach((s) => s.steps.forEach((st) => st.classList.add("on")));
}

// Contents menu closes after picking a chapter.
const toc = $<HTMLDetailsElement>(".toc-menu");
$$<HTMLAnchorElement>(".toc-menu a").forEach((a) => a.addEventListener("click", () => toc?.removeAttribute("open")));
document.addEventListener("click", (e) => {
  if (toc?.open && !toc.contains(e.target as Node)) toc.removeAttribute("open");
});

// Hotbar.
const slots = $$<HTMLButtonElement>(".slot");
const info = $<HTMLElement>("#hotbar-info");

function select(i: number) {
  const slot = slots[i];
  if (!slot || !info) return;
  slots.forEach((s) => s.setAttribute("aria-selected", String(s === slot)));
  const name = Object.assign(document.createElement("b"), { textContent: slot.dataset.name });
  const note = Object.assign(document.createElement("span"), { textContent: slot.dataset.note ?? "" });
  info.replaceChildren(name, note);
}

slots.forEach((s, i) => s.addEventListener("click", () => select(i)));
document.addEventListener("keydown", (e) => {
  const typing = e.target instanceof Element && e.target.matches("input, textarea, [contenteditable]");
  if (e.ctrlKey || e.metaKey || e.altKey || typing) return;
  const n = Number(e.key);
  if (n >= 1 && n <= slots.length) select(n - 1);
});

// Copy Discord handle.
const copied = $<HTMLElement>(".copied");
$$<HTMLButtonElement>("[data-copy]").forEach((b) =>
  b.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy!);
      if (copied) copied.textContent = `Copied "${b.dataset.copy}" to clipboard`;
    } catch {
      if (copied) copied.textContent = `Discord: ${b.dataset.copy}`;
    }
  }),
);
