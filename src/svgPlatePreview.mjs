/**
 * Parametric Millimeter Plate SVG & Net-Volume Estimator (Community Starter)
 *
 * Generates 1:1 millimeter SVG outlines and basic net volume in cm³.
 * For the full production AutoCAD R12 .DXF exporter (CUT_OUTER / CUT_INNER / DRILL_HOLES layers),
 * watertight 3D .STL mesh generator, multi-material CNC/Laser/3D-Print BOM pricing matrix,
 * and tiered batch discounting:
 * -> https://holok.gumroad.com/l/zgzmw (30% Early-Bird Code: LAUNCH30)
 */

export function generatePlatePreview(raw = {}) {
  const widthMm = Math.min(2000, Math.max(25, Number(raw.widthMm ?? 180)));
  const heightMm = Math.min(2000, Math.max(25, Number(raw.heightMm ?? 110)));
  const thicknessMm = Math.min(60, Math.max(1, Number(raw.thicknessMm ?? 4)));
  const maxR = Math.min(widthMm, heightMm) / 2 - 1;
  const cornerRadiusMm = Math.min(maxR, Math.max(0, Number(raw.cornerRadiusMm ?? 10)));

  const cornerDeductionMm2 = (4 - Math.PI) * cornerRadiusMm ** 2;
  const netAreaMm2 = Math.max(10, widthMm * heightMm - cornerDeductionMm2);
  const volumeCm3 = Number(((netAreaMm2 * thicknessMm) / 1000).toFixed(2));

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${widthMm}mm" height="${heightMm}mm" viewBox="0 0 ${widthMm} ${heightMm}">
  <rect x="0" y="0" width="${widthMm}" height="${heightMm}" rx="${cornerRadiusMm}" ry="${cornerRadiusMm}" fill="none" stroke="#dc2626" stroke-width="0.25" />
</svg>`;

  return {widthMm, heightMm, thicknessMm, cornerRadiusMm, volumeCm3, svg};
}
