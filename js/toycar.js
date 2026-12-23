// Station eleven: how electricity becomes movement, shown with a toy car. Here are the magnet made by
// current, the turning coil and the quiz. The car itself is in realcar.js.
const TOYCAR = {};
{
  const { wire, lamp, cell } = MOTOR.kit, X = 200;

  // ================================================================ from current to turning
  {
    const NX = 262, TIP = 126, clip = (x, y, a) => `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)})" d="M-9-4H8a4 4 0 0 1 0 8H-6a2.500 2.500 0 0 1 0-5H5" fill="none" stroke="#5d6a84" stroke-width="2.600" stroke-linecap="round"/>`;
    const CLIPS = [[-44, -9, 80], [-22, 9, 100], [2, 0, 90], [26, -5, 70], [46, 6, 110]];
    TOYCAR.nail = {
      sizes: ['off', 'on'], length: () => 3.5, cell: (s, w) => w.result[s],
      draw({ size, q }) {
        const on = size === 'on' && q > 0, k = on ? clamp((q - 0.4) / 0.5) ** 2 : 0, go = on ? q * 40 : null;
        return `${COG.wall()}${on ? `<ellipse cx="${NX}" cy="70" rx="46" ry="70" fill="#ffe08a" opacity=".4"/>` : ''}<path d="M${NX - 6} 18h12v${TIP - 32}l-6 14-6-14z" fill="${on ? '#c3ccdb' : '#8b97ad'}" stroke="${COL.ink}" stroke-width="2.500" stroke-linejoin="round"/><path d="M${NX - 17} 10h34v9h-34z" fill="#8b97ad" stroke="${COL.ink}" stroke-width="2.500"/>
          ${wire(`M${NX - 12} 36H60V160H78`, go)}${wire(size === 'on' ? `M182 160H200V92H${NX - 12}` : `M200 124V92H${NX - 12}`, go === null ? null : -go)}${size === 'on' ? '' : `${wire('M182 160H200')}${line([[200, 124], [222, 146]], '#c0692c', 5)}`}${Array.from({ length: 8 }, (_, i) => `<path d="M${NX - 12} ${38 + i * 7.5}l24-3" stroke="${on ? '#e88a3a' : '#c0692c'}" stroke-width="6" stroke-linecap="round"/>`).join('')}${cell(80, 160, 94, { h: 40 })}
          ${CLIPS.map(([x, dy, a], i) => clip(mix(NX - 60 + i * 30, NX + x * 0.42, k), mix(GROUND - 5, TIP - 8 + Math.abs(dy) + (i % 2) * 9, k), mix(i * 13 - 20, a, k))).join('')}`;
      },
    };
  }
  {
    const Y = 84, START = 0.35;
    TOYCAR.flip = {
      sizes: ['same', 'swap'], length: () => 6, cell: (s, w) => w.result[s],
      /** Angle of the coil. With the same current it swings to the other magnet and stays there. */
      angle: (size, q) => (size === 'swap' ? START + 2.1 * q : size === 'same' ? Math.PI - (Math.PI - START) * Math.exp(-1.1 * q) * Math.cos(2.4 * q) : START),
      draw({ size, q }) {
        const run = Math.min(q, 6), a = this.angle(size, run), on = size && q > 0, dir = size === 'swap' && Math.sin(a) < 0 ? -1 : 1, ends = dir > 0 ? ['#d43f2a', '#fff'] : ['#fff', '#d43f2a'];
        return `${COG.wall()}<path d="M84 ${Y - 48}h34q-10 48 0 96h-34z" fill="#d43f2a" stroke="${COL.ink}" stroke-width="2.500"/><path d="M316 ${Y - 48}h-34q10 48 0 96h34z" fill="#fff" stroke="${COL.ink}" stroke-width="2.500"/>${wire(`M156 184H128V${Y + 74}H192V${Y}`, on ? dir * q * 34 : null)}${wire(`M208 ${Y}V${Y + 74}H270V184H238`, on ? dir * q * 34 : null)}${cell(156, 184, 78, { h: 28, flip: dir < 0 })}
          <g transform="translate(${X} ${Y}) rotate(${((a * 360) / TAU).toFixed(1)})"><path d="M-54-15h108v30h-108z" fill="#8b97ad" stroke="${COL.ink}" stroke-width="2.500"/>${on ? `<path d="M36-15h18v30h-18z" fill="${ends[1]}" stroke="${COL.ink}" stroke-width="2"/><path d="M-54-15h18v30h-18z" fill="${ends[0]}" stroke="${COL.ink}" stroke-width="2"/>` : ''}${[-27, -18, 18, 27].map((x) => `<path d="M${x}-19v38" stroke="#c0692c" stroke-width="7" stroke-linecap="round"/>`).join('')}</g>${COG.axle(X, Y, 8)}`;
      },
    };
  }

  // ================================================================ every day
  {
    const PICS = {
      racer: () => MOTOR.plug.draw('racer'),
      desk: () => `${inside()}<path d="M212 78L150 ${GROUND}H320L262 62z" fill="#ffe08a" opacity=".6"/><path d="M150 ${GROUND}q4-14 26-14h28q22 0 26 14z" fill="${COL.ink}"/>${line([[190, 188], [150, 110], [206, 50]], '#1f62b5', 9)}<path d="M190 46l30-22 48 38-58 24z" fill="#1f62b5"/>${lamp(238, 74, 1, 0.5)}`,
      toaster: () => `${inside()}<path d="M138 100q2-30 28-30t26 30zM204 100q2-30 28-30t26 30z" fill="#e9bd83" stroke="#a5672f" stroke-width="5"/><path d="M110 112q0-16 16-16h148q16 0 16 16v72H110z" fill="#c3ccdb" stroke="${COL.ink}" stroke-width="3"/><path d="M130 128h140M130 144h140M130 160h140" stroke="#e8622a" stroke-width="6" stroke-linecap="round"/><path d="M118 184h26v16h-26zM256 184h26v16h-26z" fill="${COL.ink}"/><path d="M290 120h16v14h-16z" fill="${COL.ink}"/>`,
      train: () => `${outside(true)}${earth()}<path d="M-900 6H1300" stroke="${COL.ink}" stroke-width="3"/><path d="M190 60L214 32 190 6" fill="none" stroke="${COL.ink}" stroke-width="5" stroke-linejoin="round"/><path d="M-60 62H286q56 4 84 74v36H-60z" fill="#fff"/><path d="M-60 146H372v26H-60z" fill="#d43f2a"/><path d="M-60 84H60v34H-60zM80 84h54v34H80zM154 84h54v34h-54zM228 84h54v34h-54z" fill="#3b4870"/><path d="M300 86q24 8 38 32h-38z" fill="#3b4870"/>${[20, 74, 250, 304].map((x) => `<circle cx="${x}" cy="182" r="16" fill="${COL.ink}"/><circle cx="${x}" cy="182" r="6" fill="#c3ccdb"/>`).join('')}<path d="M-900 ${GROUND - 2}H1300v5H-900z" fill="#8b94a6"/>`,
      torch: () => MOTOR.plug.draw('torch'),
      stove: () => `${inside()}<path d="M90 130h220v70H90z" fill="#fff" stroke="#8b97ad" stroke-width="4"/><path d="M84 120h232v12H84z" fill="${COL.ink}"/><path d="M150 117h100" stroke="#e8622a" stroke-width="7" stroke-linecap="round"/><path d="M146 58h108v44q0 12-12 12h-84q-12 0-12-12z" fill="#46a3a8"/><path d="M138 52h124v9H138z" fill="#2f7f86"/><path d="M192 42h16v10h-16z" fill="${COL.ink}"/><path d="M170 34q-8-12 0-22t0-22M230 34q-8-12 0-22t0-22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${[122, 158, 194].map((x) => `<circle cx="${x}" cy="156" r="9" fill="#5d6a84"/>`).join('')}`,
    };
    TOYCAR.uses = { items: { racer: 'move', desk: 'light', toaster: 'heat', train: 'move', torch: 'light', stove: 'heat' }, kinds: ['move', 'light', 'heat'], draw: (k) => PICS[k]() };
  }
}
