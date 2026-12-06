/**
 * Wish list: a board of 49 round pegs, one per idea on an AI wish list. At rest
 * the ideas stand at uneven, low heights and one bet stands a little taller,
 * bright, with a dot on its cap. The pointer picks the peg under it: that idea
 * rises to full height, the pegs within the radius rise less the farther they
 * are, and every other idea sinks below its rest. Picking a few is letting the
 * rest go. The slider is the radius, in cells: how wide the pick spreads.
 *
 * The pattern: a continuous field, centred on a discrete pick. The pick is a
 * hit test against each peg's rest top (rule 01), and the falloff is measured
 * from the picked peg's centre, never from the moving drawing.
 */
const {
  Cam, clamp, facing, fit, prism, proj, rings, unproj, spring, stepS,
  flatDot, mk, place, pointer, put, register, disposer, solid,
} = HL;

const N = 7, CELL = 16, FOOT = 11, HMAX = 50, LOW = 1.6, EXT = N * CELL, PB = 5;

/** A fixed, uneven rest height per idea: 3 to 9, no two neighbours alike. */
const noise = (i, j) => {
  const s = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
  return s - Math.floor(s);
};
const BET = [4, 2];

/** The share of full height at u radii from the pick: a steep fall, and nothing past the radius. */
const falloff = (u) => (u >= 1 ? 0 : 0.75 * (1 - u) ** 1.1);

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  const C = Cam(45, 0.5, 1.74);
  fit(C, [[-6, -6, -PB], [EXT + 6, EXT + 6, -PB], [EXT + 6, -6, -PB], [-6, EXT + 6, -PB], [0, 0, HMAX * 0.72]], 200, 166);
  const P = proj(C), front = facing(C);
  let R = value * CELL, pick = null;

  const g = mk("g", {}, svg), pegs = [];
  const [br, bi] = rings(-6, -6, EXT + 6, EXT + 6, 10, 2.2);
  put(solid(g), prism(P, front, br, bi, -PB, 0));
  // Diagonal by diagonal from the far corner, so appending is painting back to front.
  for (let s = 0; s <= 2 * (N - 1); s++) for (let i = 0; i < N; i++) {
    const j = s - i;
    if (j < 0 || j >= N) continue;
    const bet = i === BET[0] && j === BET[1];
    const h0 = bet ? 19 : 3 + 6 * noise(i, j);
    const x0 = i * CELL + (CELL - FOOT) / 2, y0 = j * CELL + (CELL - FOOT) / 2;
    const [ring, inner] = rings(x0, y0, x0 + FOOT, y0 + FOOT, FOOT / 2, 1.1);
    pegs.push({ i, j, h0, bet, cx: (i + 0.5) * CELL, cy: (j + 0.5) * CELL, ring, inner,
      sp: spring(h0, { eps: 0.04 }), el: solid(g), drawn: NaN, lit: null });
  }
  const bet = pegs.find((p) => p.bet);

  // The mark: one dot on the cap of the lit peg, moved in the paint order to
  // just after it, so the pegs in front still cover it.
  const mark = mk("g", {}, g);
  const dot = flatDot(mark, C, 0.9, "dot");
  let mp = null;

  const lit = () => pick || bet;
  function drawMark() {
    const p = lit();
    if (p !== mp) { mp = p; mp.el.g.after(mark); }
    place(dot, P(p.cx, p.cy, Math.max(0.6, p.sp.x)));
  }
  // A peg whose spring hasn't moved keeps its paths: most of the 49 are still on most frames.
  function drawPeg(p) {
    const h = Math.max(0.6, p.sp.x), on = p === lit();
    if (h !== p.drawn) { p.drawn = h; put(p.el, prism(P, front, p.ring, p.inner, 0, h)); }
    if (on !== p.lit) { p.lit = on; p.el.sil.classList.toggle("hi", on); }
  }

  const B = register(stage, (dt) => {
    let m = false;
    for (const p of pegs) { if (stepS(p.sp, dt)) m = true; drawPeg(p); }
    drawMark();
    return m;
  });
  bag.add(B.unregister);

  function retarget() {
    for (const p of pegs) {
      if (!pick) { p.sp.t = p.h0; continue; }
      if (p === pick) { p.sp.t = HMAX; continue; }
      const u = Math.hypot(p.cx - pick.cx, p.cy - pick.cy) / R;
      p.sp.t = clamp(LOW + (HMAX - LOW) * falloff(u), LOW, HMAX);
    }
    read.textContent = pick ? `idea ${pick.i}·${pick.j}` : "rest";
    B.wake();
  }

  // Rule 01: each peg is tested at its own rest top, which never moves, and the
  // peg that puts the pointer nearest its middle is picked.
  function hit(sx, sy) {
    let best = null, bd = Infinity;
    for (const p of pegs) {
      const [x, y] = unproj(C, sx, sy, p.h0);
      const d = Math.hypot(x - p.cx, y - p.cy);
      if (d < bd) { bd = d; best = p; }
    }
    return bd <= CELL * 0.75 ? best : null;
  }

  bag.add(pointer(stage, {
    move: (pt) => { const p = hit(pt[0], pt[1]); if (p !== pick) { pick = p; retarget(); } },
    leave: () => { pick = null; retarget(); },
  }));
  bag.add(() => svg.replaceChildren());

  return {
    set: (v) => { R = v * CELL; if (pick) retarget(); },
    destroy: bag.dispose,
  };
}

hairline({
  name: "wishlist",
  means: "A wish list of ideas as pegs: pick one and the few near it rise, while every other idea sinks.",
  rules: [1, 3, 4, 5],
  range: [1.2, 2, 3],
  tour: [[140, 140], [262, 150], [200, 214], null],
  mount,
});
