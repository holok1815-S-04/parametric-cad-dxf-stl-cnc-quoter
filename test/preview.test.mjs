import test from 'node:test';
import assert from 'node:assert/strict';
import {generatePlatePreview} from '../src/svgPlatePreview.mjs';

test('generatePlatePreview computes 1:1 mm SVG and net cm3 volume', () => {
  const res = generatePlatePreview({widthMm: 100, heightMm: 50, thicknessMm: 2, cornerRadiusMm: 0});
  assert.equal(res.volumeCm3, 10);
  assert.ok(res.svg.includes('width="100mm"'));
});
