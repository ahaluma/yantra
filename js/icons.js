// Small line pictures for buttons. They stand beside a word, never alone.
const ICONS = {
  home: '<path d="M3 11l9-8 9 8M6 9v11h12V9M10 20v-6h4v6"/>',
  back: '<path d="M20 12H5m7-7l-7 7 7 7"/>',
  next: '<path d="M4 12h15m-7-7l7 7-7 7"/>',
  go: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>',
  again: '<path d="M5 12a7 7 0 1 0 2-5M7 2v5h5"/>',
  read: '<path d="M3 9h4l6-5v16l-6-5H3zM17 9q2 3 0 6M20 6q4 6 0 12"/>',
  stop: '<path d="M6 6h12v12H6z" fill="currentColor"/>',
  done: '<path d="M4 13l5 5L20 6"/>',
  force: '<path d="M4 17V9l3-5h3v4l-2 1v3q4-4 8-2 5 2 4 9H8q-4 0-4-2z"/>',
  way: '<path d="M3 20q8 0 8-6t8-6M19 8V3M19 3l-4 2.500 4 2M3 20h.1"/>',
  time: '<circle cx="12" cy="13" r="8"/><path d="M12 8v5l3 2M9 2h6"/>',
  bike: '<circle cx="5.500" cy="16" r="3.800"/><circle cx="18.500" cy="16" r="3.800"/><path d="M5.500 16L9 8h7l2.500 8M9 8l3 8 4-8M7 7h4M16 8l-1-3h3"/>',
  stairs: '<path d="M3 20h4v-4h4v-4h4V8h5"/>',
  mountain: '<path d="M2 20L12 4l10 16zM9 9l3 2 3-2"/>',
  box: '<path d="M4 8h16v12H4zM4 8l3-4h10l3 4M12 4v8"/>',
  compare: '<path d="M4 20V4M10 20L21 9M2 6l2-3 2 3M17 9h4v4"/>',
  boards: '<path d="M2 20h20V6zM9 20v-5M15 20v-9"/>',
  strong: '<path d="M4 9v6M7 6v12M17 6v12M20 9v6M7 12h10"/>',
  yard: '<path d="M3 5h18v14H3zM3 10h18M3 14.500h18M9 5v5M15 10v4.500M9 14.500V19"/>',
  notes: '<path d="M5 3h14v18H5zM9 3v18M12 8h4M12 12h4"/>',
};
const icon = (k) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k]}</svg>`;
