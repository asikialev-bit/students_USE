// Глобальный реестр задач по номерам ЕГЭ (1..12)
window.EGE_TASKS = window.EGE_TASKS || {};

// Построение координатной сетки с осями и подписями
function makeGridSVG({ xMin, xMax, yMin, yMax, width = 360, height = 240, step = 1, xLabel = 'x', yLabel = 'y', draw }) {
  const padL = 28, padR = 20, padT = 20, padB = 24;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const sx = (x) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const sy = (y) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

  let grid = '';
  for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x += step) {
    const px = sx(x).toFixed(1);
    grid += `<line class="grid-minor" x1="${px}" y1="${padT}" x2="${px}" y2="${height - padB}" />`;
  }
  for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y += step) {
    const py = sy(y).toFixed(1);
    grid += `<line class="grid-minor" x1="${padL}" y1="${py}" x2="${width - padR}" y2="${py}" />`;
  }

  const ox = sx(0).toFixed(1);
  const oy = sy(0).toFixed(1);
  const yAxisInRange = xMin <= 0 && 0 <= xMax;
  const xAxisInRange = yMin <= 0 && 0 <= yMax;

  let axes = '';
  if (xAxisInRange) {
    axes += `<line class="axis" x1="${padL - 4}" y1="${oy}" x2="${width - padR + 8}" y2="${oy}" />`;
    axes += `<polygon points="${width - padR + 10},${oy} ${width - padR + 3},${Number(oy) - 3.5} ${width - padR + 3},${Number(oy) + 3.5}" fill="var(--foreground)" />`;
    axes += `<text class="axis-label" x="${width - padR + 4}" y="${Number(oy) - 8}">${xLabel}</text>`;
  }
  if (yAxisInRange) {
    axes += `<line class="axis" x1="${ox}" y1="${height - padB + 4}" x2="${ox}" y2="${padT - 8}" />`;
    axes += `<polygon points="${ox},${padT - 10} ${Number(ox) - 3.5},${padT - 3} ${Number(ox) + 3.5},${padT - 3}" fill="var(--foreground)" />`;
    axes += `<text class="axis-label" x="${Number(ox) + 7}" y="${padT - 4}">${yLabel}</text>`;
  }
  if (xAxisInRange && yAxisInRange) {
    axes += `<text class="tick-label" x="${Number(ox) - 10}" y="${Number(oy) + 12}">0</text>`;
    if (xMax >= 1) axes += `<text class="tick-label" x="${(sx(1) - 3).toFixed(1)}" y="${Number(oy) + 12}">1</text>`;
    if (yMax >= 1) axes += `<text class="tick-label" x="${Number(ox) - 10}" y="${(sy(1) + 4).toFixed(1)}">1</text>`;
  }

  const extra = draw ? draw({ sx, sy, padL, padR, padT, padB, width, height }) : {};

  return `<svg viewBox="0 0 ${width} ${height}" class="svg-grid w-full max-w-[380px] h-auto rounded-lg border border-[var(--border)] bg-[var(--background)] select-none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="vec-arrow-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--chart-1)"/>
      </marker>
      <marker id="vec-arrow-2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--chart-2)"/>
      </marker>
    </defs>
    ${grid}
    ${extra.under || ''}
    ${axes}
    ${extra.over || ''}
  </svg>`;
}

// Сглаженная кривая (Catmull-Rom -> Cubic Bezier)
function smoothPath(pts, sx, sy) {
  if (pts.length < 2) return '';
  const p = pts.map(([x, y]) => [sx(x), sy(y)]);
  let d = `M ${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i === 0 ? i : i - 1];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2 < p.length ? i + 2 : i + 1];
    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

function polyPath(pts, sx, sy) {
  return pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`).join(' ');
}

function openIntervalDots(pts, sx, sy) {
  return pts.map(([x, y]) => `<circle cx="${sx(x).toFixed(1)}" cy="${sy(y).toFixed(1)}" r="3.5" fill="var(--background)" stroke="var(--chart-1)" stroke-width="2" />`).join('');
}

function tickMarksX(vals, sx, sy) {
  return vals.map(v => `<line x1="${sx(v).toFixed(1)}" y1="${sy(0) - 3}" x2="${sx(v).toFixed(1)}" y2="${sy(0) + 3}" stroke="var(--foreground)" stroke-width="1.2"/><text class="tick-label" x="${sx(v).toFixed(1)}" y="${sy(0) + 14}" text-anchor="middle">${v}</text>`).join('');
}

function makeDiagramSVG({ width = 340, height = 220, content }) {
  return `<svg viewBox="0 0 ${width} ${height}" class="svg-grid w-full max-w-[380px] h-auto rounded-lg border border-[var(--border)] bg-[var(--background)] select-none" xmlns="http://www.w3.org/2000/svg">${content}</svg>`;
}
