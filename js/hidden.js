// Ramps in disguise. A wedge is a ramp that is pushed under or into something, a screw is a ramp
// wound around a stick. As with the boards, friction is left out: half the strength, twice the way.
// Experiments have sizes, force (1 is the most), count (strokes or turns) and seconds per count.
const HIDDEN = {};
{
  const near = (s, inner) => `<g transform="translate(200 ${GROUND}) scale(${s}) translate(-200 ${-GROUND})">${inner}</g>`;
  const turn = (x, y, deg, inner) => `<g transform="translate(${p2([x, y])}) rotate(${deg.toFixed(1)})">${inner}</g>`;
  const barrel = (x, y, r, deg) => turn(x, y, deg, `<circle r="${r}" fill="#a8652f"/><circle r="${r - 3}" fill="${COL.wood}"/><path d="M-7-${r - 5}V${r - 5}M0-${r - 3}V${r - 3}M7-${r - 5}V${r - 5}" stroke="${COL.woodDark}" stroke-width="1.500"/><circle cx="8" r="2.500" fill="${COL.ink}"/>`);
  /** Strength as a bar and a counter, above the picture. */
  const display = (w, force, n) => `${word(14, 15, w.short, 'dark', 'start')}<rect x="14" y="22" width="126" height="18" rx="6" fill="#fff" opacity=".6"/><rect x="14" y="22" width="${(126 * force).toFixed(1)}" height="18" rx="6" fill="${COL.short}"/><circle cx="352" cy="32" r="20" fill="#fff" stroke="${COL.ink}" stroke-width="4"/>${word(352, 38, n, 'clock')}${word(352, 72, w.count, 'dark')}`;

  // ---------------------------------------------------------------- left the load moves, right the ramp
  {
    const T = 5, R = 18, SLOPE = 0.36, a = Math.atan(SLOPE), up = R / Math.cos(a), LONG = 96, CX = 250;
    HIDDEN.wedge = {
      T,
      draw(q, w) {
        const k = clamp(q / T), go = k > 0 && k < 1, c = q * 7, step = (z) => [5 * Math.cos(c + z), -Math.max(0, 4 * Math.sin(c + z))], feet = go ? [step(0), step(Math.PI)] : undefined;
        const bx = mix(58, 136, k), by = GROUND - Math.max(R, (bx - 48) * SLOPE + up), tx = bx - 36, ty = GROUND - Math.max(0, (tx - 48) * SLOPE);
        const tip = mix(CX + 8, CX - 76, k), y = GROUND - Math.max(R, (CX - tip) * SLOPE + up), end = tip + LONG;
        return `${inside()}<path d="M48 ${GROUND}L152 ${GROUND - 104 * SLOPE}V${GROUND}z" fill="${COL.wood}"/><path d="M152 ${GROUND - 104 * SLOPE}h14V${GROUND}h-14z" fill="${COL.woodDark}"/>
          ${barrel(bx, by, R, ((bx - 58) / R) * 57.3)}${person(tx, ty, 'long', { lean: go ? 0.3 : 0, feet, hands: q > 0 ? [[17, by - ty - 2], [18, by - ty + 3]] : null })}
          <path d="M${CX - 28} ${GROUND}V104H${CX + 28}V${GROUND}" fill="none" stroke="#2f7f86" stroke-width="8" stroke-linejoin="round"/>${barrel(CX, y, R, 0)}
          <path d="M${tip.toFixed(1)} ${GROUND}L${end.toFixed(1)} ${GROUND - LONG * SLOPE}V${GROUND}z" fill="${COL.wood}"/><path d="M${end.toFixed(1)} ${GROUND - LONG * SLOPE}v${LONG * SLOPE}h-7v-${((LONG - 7) * SLOPE).toFixed(1)}z" fill="${COL.woodDark}"/>
          ${person(end + 19, GROUND, 'short', { dir: -1, lean: go ? 0.35 : 0, feet, hands: q > 0 ? [[18, -24], [18, -18]] : null })}
          ${go ? arrow(bx - 20, by - 42, -a, 0.35, COL.long, 0.8) + arrow(end + 22, 112, Math.PI, 0.35, COL.short, 0.8) : ''}${k > 0.1 ? `<path d="M${CX} ${(y - 26).toFixed(1)}v-16m-6 6l6-7l6 7" fill="none" stroke="${COL.ink}" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/>` : ''}${tags(w.still, 90, w.wedge, 270)}`;
      },
    };
  }

  // ---------------------------------------------------------------- three wedges split the same log
  {
    const LEN = 45, GAP = 8, HIT = 5, TOPY = GROUND - 60, X = 178, WIDTH = { wide: 24, middle: 12, slim: 8 };
    HIDDEN.split = {
      sizes: ['wide', 'middle', 'slim'], seconds: 0.8,
      force: { wide: 1, middle: 1 / 2, slim: 1 / 3 },
      count: { wide: 3, middle: 6, slim: 9 },
      WIDTH, GAP, HIT, LEN,
      draw({ size, q, w }) {
        const n = size ? this.count[size] : 0, u = size && q > 0 ? Math.min(q / this.seconds, n) : 0, i = Math.floor(u), f = u - i, over = n > 0 && u >= n;
        // The hammer swings up and comes down. The wedge moves only in the moment it is hit.
        const swing = over || !u ? 0.6 : f < 0.65 ? Math.sin((f / 0.65) * Math.PI * 0.5) : f < 0.85 ? 1 - (f - 0.65) / 0.2 : 0;
        const depth = HIT * (over ? n : i + (u ? clamp((f - 0.85) / 0.15) : 0)), wide = WIDTH[size] || 0, gap = (wide * depth) / LEN, open = over ? 9 : (gap / 2 / 60) * 57.3;
        const half = (s) => turn(X, GROUND, s * open, `<path d="M0 0V-60H${s * 32}V0z" fill="${s < 0 ? '#a8693a' : '#8d5328'}"/><path d="M0-60H${s * 32}v7H0z" fill="#e9bd83"/><path d="M${s * 12}-48v36M${s * 23}-42v30" stroke="#6d3f1d" stroke-width="2" stroke-linecap="round"/>`);
        const top = TOPY - LEN + depth, wedge = size ? `<path d="M${X - wide / 2} ${top}h${wide}L${X} ${top + LEN}z" fill="#8b97ad"/><path d="M${X - wide / 2} ${top}h${wide / 2}V${top + LEN}z" fill="#c3ccdb"/>` : '';
        const feetY = GROUND - 34, mx = X + 62, h = [X + 40, top - 3 - 24 * swing], tilt = 38 * swing;
        const hammer = size ? turn(h[0], h[1], tilt, `<path d="M4 0H-36" stroke="${COL.woodDark}" stroke-width="5" stroke-linecap="round"/><path d="M-48-13h16V4h-16z" fill="${COL.ink}"/>`) : '';
        const effort = u && !over ? this.force[size] : 0;
        return `${outside(true)}${earth()}${near(1.05, `<path d="M${mx - 18} ${feetY}h38v34h-38z" fill="#8d5328"/><path d="M${mx - 18} ${feetY}h38v6h-38z" fill="#e9bd83"/>${half(-1)}${half(1)}${wedge}${person(mx, feetY, 'short', { dir: -1, lean: 0.1 + 0.15 * (1 - swing) * (u && !over ? 1 : 0), effort, phase: q, hands: size ? [[mx - h[0], h[1] - feetY], [mx - h[0] + 3, h[1] - feetY + 2]] : null })}${hammer}`)}
          ${u && !over && f > 0.6 ? arrow(X - 92, 92, TAU / 4, this.force[size], COL.short, 0.9) : ''}${display(w, size ? this.force[size] : 0, over ? n : i)}`;
      },
    };
  }

  // ---------------------------------------------------------------- a paper ramp is wound around a pencil
  {
    const T = 6, R = 21, H = 104, TURNS = 2, L = TAU * R * TURNS, CX = 92, B = GROUND - 12;
    /** The edge of the paper once `u` of it is wound up: pieces in front of the pencil, first ones first. */
    const front = (u) => {
      const runs = [];
      let run = null;
      for (let s = 0; s <= u + 0.01; s += 2) {
        const th = (u - s) / R, p = [CX + R * Math.cos(th), B - H * (1 - s / L)];
        if (Math.sin(th) >= -0.05) { if (!run) runs.push((run = [])); run.push(p); } else run = null;
      }
      return runs.filter((r) => r.length > 1);
    };
    HIDDEN.spiral = {
      T,
      draw(q, w) {
        const u = L * clamp(q / T), left = L - u, h = H * (1 - u / L), runs = front(u), seen = clamp((q - T) / 0.5), x = CX + R;
        const bolt = `<g opacity="${seen}"><path d="M296 78h48v18h-48z" fill="#5d6a84"/><path d="M296 78h16v18h-16z" fill="#8b97ad"/><path d="M308 96h24v84l-12 12l-12-12z" fill="#aeb8ca"/>${[0, 1, 2, 3, 4].map((i) => line([[306, 112 + i * 16], [334, 102 + i * 16]], COL.short, 5)).join('')}${word(320, 226, w.screw, 'tag')}</g>`;
        return `${inside()}<path d="M${CX - R} ${B}V72L${CX} 36L${x} 72V${B}z" fill="#ffc93c"/><path d="M${CX + 7} ${B}V72H${x}V${B}z" fill="#e8a91f"/><path d="M${CX - R} 72L${CX} 36L${x} 72z" fill="#f3d9b0"/><path d="M${CX - 7} 48L${CX} 36L${CX + 7} 48z" fill="${COL.ink}"/>
          ${runs.map((r) => `<path d="M${r.map(p2).join('L')}V${B}H${r[0][0].toFixed(1)}z" fill="#fffaf0" stroke="#e6d8bd" stroke-width="1"/>${line(r, COL.short, 5)}`).join('')}
          ${left > 1 ? `<path d="M${x} ${B}V${(B - h).toFixed(1)}L${(x + left).toFixed(1)} ${B}z" fill="#fffaf0"/>${line([[x, B - h], [x + left, B]], COL.short, 5)}` : ''}<path d="M-900 ${B}H1300v12H-900z" fill="#46a3a8"/>${bolt}`;
      },
    };
  }

  // ---------------------------------------------------------------- a screw lifts pumpkins, with three threads
  {
    const RISE = 48, PITCH = { coarse: 24, middle: 12, fine: 6 }, X = 170, NUT = GROUND - 34;
    HIDDEN.jack = {
      sizes: ['coarse', 'middle', 'fine'], seconds: 0.8,
      force: { coarse: 1, middle: 1 / 2, fine: 1 / 4 },
      count: { coarse: 2, middle: 4, fine: 8 },
      PITCH, RISE,
      draw({ size, q, w }) {
        const n = size ? this.count[size] : 0, u = size && q > 0 ? Math.min(q / this.seconds, n) : 0, over = n > 0 && u >= n, y = NUT - 14 - (size ? u * PITCH[size] : 0), a = u * TAU, rim = (t) => [X + 40 * Math.cos(t), NUT + 9 * Math.sin(t)];
        // The wheel turns in its place. The screw does not turn, so the thread carries it up.
        let thread = '';
        if (size) for (let t = y + 6; t < NUT + 6; t += PITCH[size]) thread += line([[X - 13, t + PITCH[size] / 2], [X + 13, t]], COL.short, Math.min(4, PITCH[size] * 0.45));
        const spokes = [0, 1, 2, 3].map((i) => line([[X, NUT], rim(a + (i * TAU) / 4)], '#e8a91f', 4)).join(''), mark = rim(a), busy = u > 0 && !over, hand = [X + 40 + 4 * Math.cos(a), NUT + 7 * Math.sin(a)], mx = X + 66;
        return `${outside(true)}${earth()}${near(1.05, `<path d="M${X - 13} ${y}h26V${NUT}h-26z" fill="#aeb8ca"/><path d="M${X - 13} ${y}h8V${NUT}h-8z" fill="#d5dce8"/><clipPath id="rod"><path d="M${X - 15} ${y}h30V${NUT}h-30z"/></clipPath><g clip-path="url(#rod)">${thread}</g>
          <path d="M${X - 34} ${y - 6}h68v7h-68z" fill="#2f7f86"/><g transform="translate(${X} ${(y + 7).toFixed(1)})">${LIFT.load('pumpkins')}</g><path d="M${X - 26} ${NUT + 4}h52l8 ${GROUND - NUT - 4}h-68z" fill="#b5523a"/><path d="M${X - 26} ${NUT + 4}h16l-4 ${GROUND - NUT - 4}h-20z" fill="#cf6a4e"/>
          <ellipse cx="${X}" cy="${NUT}" rx="40" ry="9" fill="none" stroke="#ffc93c" stroke-width="6"/>${spokes}<ellipse cx="${X}" cy="${NUT}" rx="16" ry="5" fill="#e8a91f"/><circle cx="${mark[0].toFixed(1)}" cy="${mark[1].toFixed(1)}" r="5" fill="${COL.ink}"/>
          ${person(mx, GROUND, 'short', { dir: -1, lean: busy ? 0.15 + 0.2 * this.force[size] : 0, effort: busy ? this.force[size] : 0, phase: q, hands: busy ? [[mx - hand[0], hand[1] - GROUND], [mx - hand[0] + 3, hand[1] - GROUND + 3]] : null })}
          <path d="M${X - 56} ${NUT - 14}v-${RISE}m-5 6l5-7l5 7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`)}
          ${display(w, size ? this.force[size] : 0, Math.floor(u + 0.001))}`;
      },
    };
  }

  // ---------------------------------------------------------------- which of the three is it?
  {
    const helix = (x, y0, y1, r, turns, front) => { const p = []; let run = null; for (let i = 0; i <= 120; i++) { const th = (i / 120) * turns * TAU; if (Math.sin(th) >= -0.01 === front) { if (!run) p.push((run = [])); run.push([x + r * Math.cos(th), mix(y0, y1, i / 120) + 7 * Math.sin(th)]); } else run = null; } return p; };
    const PICS = {
      truck: () => `${outside()}${earth()}<path d="M190 92H330V178H190z" fill="#fff"/><path d="M190 92H330v10H190z" fill="${COL.long}"/><path d="M334 118h34l20 30v30h-54z" fill="${COL.long}"/><path d="M344 126h20l13 20h-33z" fill="#cfeaf5"/><path d="M186 172H390v8H186z" fill="${COL.ink}"/>${[222, 350].map((x) => `<circle cx="${x}" cy="185" r="15" fill="${COL.ink}"/><circle cx="${x}" cy="185" r="6" fill="#aeb8ca"/>`).join('')}${line([[96, 198], [188, 172]], COL.woodDark, 8)}${line([[96, 196], [188, 170]], COL.wood, 4)}${turn(140, 181, -15.8, '<path d="M-15-26h30V0h-30z" fill="#c98d4f"/><path d="M-4-26h8V0h-8z" fill="#f6e2b8"/>')}${person(104, 194, 'long', { lean: 0.3, hands: [[20, -27], [21, -22]] })}`,
      door: () => `${inside()}<path d="M96 14H214V${GROUND}H96z" fill="#fff"/><path d="M106 24H204V${GROUND - 6}H106z" fill="#46a3a8"/><path d="M118 38h74v56h-74zM118 108h74v62h-74z" fill="#2f7f86"/><circle cx="194" cy="102" r="6" fill="#ffc93c"/><path d="M176 ${GROUND}L250 ${GROUND - 28}V${GROUND}z" fill="${COL.short}"/><path d="M242 ${GROUND - 25}l8-3v28h-8z" fill="#a92c1b"/>`,
      jar: () => `${inside()}<path d="M150 98h100v84q0 18-18 18h-64q-18 0-18-18z" fill="#d43f2a"/><path d="M150 98h22v102h-4q-18 0-18-18z" fill="#f0705a"/><path d="M160 72h80v28h-80z" fill="#e4f6f3"/>${line([[158, 86], [242, 78]], '#5d6a84', 4)}${line([[158, 97], [242, 89]], '#5d6a84', 4)}<path d="M172 130h56v40h-56z" fill="#fff"/><circle cx="200" cy="150" r="12" fill="#d43f2a"/><path d="M200 138q2-8 8-8" stroke="#3f7a3a" stroke-width="3" fill="none"/>${turn(200, 40, -8, '<path d="M-48-14h96v26h-96z" fill="#ffc93c"/><path d="M-34-14v26M-18-14v26M-2-14v26M14-14v26M30-14v26" stroke="#e8a91f" stroke-width="4"/>')}`,
      knife: () => `${inside()}<path d="M60 ${GROUND - 14}H340v14H60z" fill="${COL.wood}"/><path d="M196 ${GROUND - 14}q-46 0-46-40q0-32 30-32q12 0 16 7z" fill="#d43f2a"/><path d="M214 ${GROUND - 14}q46 0 46-40q0-32-30-32q-12 0-16 7z" fill="#a92c1b"/><path d="M191 ${GROUND - 22}q-32 0-34-32q0-24 24-24q8 0 10 6z" fill="#fff6dc"/><path d="M194 74h22l-11 104z" fill="#aeb8ca"/><path d="M194 74h11v104z" fill="#e3e8f0"/><path d="M190 36h30v40h-30z" fill="${COL.ink}"/>`,
      slide: () => `${outside()}${tree(40, 202, 1.1)}${earth()}<path d="M112 ${GROUND}V96M142 ${GROUND}V96" stroke="#ffc93c" stroke-width="6"/><path d="M112 116h30M112 136h30M112 156h30M112 176h30" stroke="#e8a91f" stroke-width="5"/><path d="M108 92h52v8h-52z" fill="#e8a91f"/><path d="M112 92V62M156 92V62M112 64h44" stroke="#ffc93c" stroke-width="5" stroke-linecap="round"/><path d="M158 96L280 184q8 6 18 6h20" fill="none" stroke="#a92c1b" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="M158 92L280 180q8 6 18 6h20" fill="none" stroke="${COL.short}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${person(134, 92, 'short')}`,
      spiral: () => `${outside()}${tree(60, 202, 1.1)}${earth()}${helix(200, 58, 190, 58, 2.5, false).map((r) => line(r, '#154a8c', 14)).join('')}<path d="M190 34h20V${GROUND}h-20z" fill="#ffc93c"/><path d="M203 34h7V${GROUND}h-7z" fill="#e8a91f"/><path d="M160 38L200 10L240 38z" fill="#d43f2a"/>${helix(200, 58, 190, 58, 2.5, true).map((r) => line(r, COL.long, 14) + line(r.map(([x, y]) => [x, y - 3]), '#5b9be0', 5)).join('')}`,
    };
    HIDDEN.find = { items: { truck: 'ramp', door: 'wedge', jar: 'screw', slide: 'ramp', knife: 'wedge', spiral: 'screw' }, kinds: ['ramp', 'wedge', 'screw'], draw: (k) => PICS[k]() };
  }
}
