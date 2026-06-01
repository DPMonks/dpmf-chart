// DPMF-chart Core Engine
// Handles canvas setup, candle geometry, and neon glow rendering

import { neonTheme } from './dpmf-theme.js';
import { mapValue } from './dpmf-utils.js';

const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
document.body.style.margin = '0';
document.body.style.background = neonTheme.background;
document.body.appendChild(canvas);

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Draw a single candle with neon glow
function drawCandle(x, open, close, high, low, color) {
  ctx.strokeStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = neonTheme.glowIntensity;
  ctx.lineWidth = 2;

  // Wick
  ctx.beginPath();
  ctx.moveTo(x, mapValue(high));
  ctx.lineTo(x, mapValue(low));
  ctx.stroke();

  // Body
  const bodyTop = mapValue(Math.max(open, close));
  const bodyBottom = mapValue(Math.min(open, close));
  ctx.fillStyle = color;
  ctx.fillRect(x - 3, bodyTop, 6, bodyBottom - bodyTop);
}

// Render chart from data array
export function renderChart(data) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const candleSpacing = 15;
  const startX = 100;

  data.forEach((candle, i) => {
    const color = candle.close >= candle.open ? neonTheme.upColor : neonTheme.downColor;
    drawCandle(startX + i * candleSpacing, candle.open, candle.close, candle.high, candle.low, color);
  });
}

// Demo data for design preview
const demoData = [
  { open: 1, high: 3, low: 1, close: 2 },
  { open: 2, high: 4, low: 2, close: 3 },
  { open: 3, high: 3.5, low: 2, close: 2.2 },
  { open: 2.2, high: 5, low: 2, close: 4.5 },
];

renderChart(demoData);
