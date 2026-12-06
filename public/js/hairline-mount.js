/*
 * Mounts one Hairline figure into [data-hairline-mount] on this page.
 *
 * The engine (hairline-kernel.js) and the figure (hairline-wishlist.js) come
 * from lucasmarkes/hairline (MIT, see hairline-LICENSE.txt) and the
 * hairline-create skill. This file stands in for the skill's bench page: no
 * slider, no theme or play buttons, the figure's default intensity, and the
 * read-out turned into plain words for visitors.
 */
(() => {
  const host = document.querySelector("[data-hairline-mount]");
  if (!host) { window.hairline = () => {}; return; }

  // The read-out names the idea under the pointer ("idea 4·2") or says "rest".
  // Shown as "Idea 27 of 49: picked. The other 48 can wait."
  const words = (t) => {
    const m = /^idea (\d+)·(\d+)$/.exec(t || "");
    if (!m) return "49 ideas on the wish list";
    const n = Number(m[2]) * 7 + Number(m[1]) + 1;
    return `Idea ${n} of 49: picked. The other 48 can wait.`;
  };

  window.hairline = (figure) => {
    if (typeof HL === "undefined") return;
    HL.inject(document);
    const stage = host.querySelector("[data-hairline-stage]");
    const caption = host.querySelector("[data-hairline-read]");
    stage.setAttribute("data-hairline", figure.name);
    stage.setAttribute("role", "img");
    stage.setAttribute("aria-label", figure.means);
    const svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage);

    let text = null;
    const read = {
      get textContent() { return text; },
      set textContent(v) { text = v == null ? "" : String(v); if (caption) caption.textContent = words(text); },
    };
    figure.mount({ stage, svg, read }, figure.range[1]);
    if (text === null) read.textContent = "rest";
  };
})();
