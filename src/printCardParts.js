// What the Print Status (customizable) card can show (PrintCardCustom.vue; its macro message always shows), and what
// it shows by default: all of it, like the stock card. Its options turn each number off and set their order.
export const PRINTX_STATS = [
  ['layer', 'Layer'],
  ['z', 'Z'],
  ['speed', 'Speed'],
  ['flow', 'Flow'],
  ['filament', 'Filament'],
  ['time', 'Print time'],
  ['slicer', 'Slicer'],
  ['left', 'Left'],
  ['eta', 'ETA'],
  ['layertime', 'Layer time'],
  ['tool', 'Tool'],
];
export const PRINTX_DEFAULT = {
  thumb: true,
  stats: PRINTX_STATS.map(([k]) => k),
};

// the order the numbers show in: as arranged in the card's options (o.order), any number not in it (a newer one)
// after them in its own place
export function pxOrder(o) {
  const all = PRINTX_STATS.map(([k]) => k);
  const own = (o?.order || []).filter((k) => all.includes(k));
  return [...own, ...all.filter((k) => !own.includes(k))];
}
