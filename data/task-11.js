window.EGE_TASKS[11] = [
  {
    id: 1, topic: 'line', topicLabel: 'Линейная функция',
    text: 'На рисунке изображён график функции <i>f</i>(<i>x</i>) = <i>kx</i> + <i>b</i>. Найдите <i>f</i>(8).',
    answer: '15',
    solution: 'Прямая проходит через отмеченные точки (0; −1) и (2; 3). Значит, b = −1, а k = (3 − (−1)) / (2 − 0) = 2. Получаем f(x) = 2x − 1, откуда f(8) = 2 · 8 − 1 = 15.',
    svg: () => makeGridSVG({
      xMin: -2.5, xMax: 4.5, yMin: -3.5, yMax: 5.5,
      draw: ({ sx, sy }) => ({
        over: `
          <line class="curve-main" x1="${sx(-1.2)}" y1="${sy(-3.4)}" x2="${sx(3.2)}" y2="${sy(5.4)}" />
          <circle class="pt-dot" cx="${sx(0)}" cy="${sy(-1)}" r="3.8"/>
          <circle class="pt-dot" cx="${sx(2)}" cy="${sy(3)}" r="3.8"/>
        `
      })
    })
  },
  {
    id: 2, topic: 'parabola', topicLabel: 'Парабола',
    text: 'На рисунке изображён график функции <i>f</i>(<i>x</i>) = <i>ax</i><sup>2</sup> + <i>bx</i> + <i>c</i>. Найдите <i>f</i>(5).',
    answer: '8',
    solution: 'Вершина параболы находится в точке (2; −1), поэтому f(x) = a(x − 2)² − 1. График проходит через точку (0; 3): a(0 − 2)² − 1 = 3 ⇒ 4a = 4 ⇒ a = 1. Тогда f(5) = (5 − 2)² − 1 = 8.',
    svg: () => makeGridSVG({
      xMin: -1.5, xMax: 5.5, yMin: -2.5, yMax: 5.5,
      draw: ({ sx, sy }) => {
        const pts = [];
        for (let x = -0.4; x <= 4.4; x += 0.2) {
          pts.push([x, (x - 2) * (x - 2) - 1]);
        }
        return {
          over: `
            <path class="curve-main" d="${polyPath(pts, sx, sy)}" />
            <circle class="pt-dot" cx="${sx(2)}" cy="${sy(-1)}" r="3.8"/>
            <circle class="pt-dot" cx="${sx(0)}" cy="${sy(3)}" r="3.8"/>
            <circle class="pt-dot" cx="${sx(4)}" cy="${sy(3)}" r="3.8"/>
          `
        };
      }
    })
  },
  {
    id: 3, topic: 'hyperbola', topicLabel: 'Гипербола',
    text: 'На рисунке изображён график функции <i>f</i>(<i>x</i>) = <i>k</i> / <i>x</i>. Найдите <i>f</i>(12).',
    answer: '0,5',
    solution: 'График проходит через отмеченную точку (2; 3). Подставим в уравнение: 3 = k / 2, откуда k = 6. Следовательно, f(12) = 6 / 12 = 0,5.',
    svg: () => makeGridSVG({
      xMin: -5.5, xMax: 5.5, yMin: -5.5, yMax: 5.5,
      draw: ({ sx, sy }) => {
        const pos = [], neg = [];
        for (let x = 1.1; x <= 5.2; x += 0.2) pos.push([x, 6 / x]);
        for (let x = -5.2; x <= -1.1; x += 0.2) neg.push([x, 6 / x]);
        return {
          over: `
            <path class="curve-main" d="${polyPath(pos, sx, sy)}" />
            <path class="curve-main" d="${polyPath(neg, sx, sy)}" />
            <circle class="pt-dot" cx="${sx(2)}" cy="${sy(3)}" r="3.8"/>
          `
        };
      }
    })
  }
];
