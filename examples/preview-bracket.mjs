import {generatePlatePreview} from '../src/svgPlatePreview.mjs';

const sample = generatePlatePreview({
  widthMm: 180,
  heightMm: 110,
  thicknessMm: 5,
  cornerRadiusMm: 12,
});

console.log('Net Volume (cm³):', sample.volumeCm3);
console.log(sample.svg);
