window.EGE_TASKS[2] = [
  {
    id: 1, topic: 'dot', topicLabel: 'Скалярное произведение',
    text: 'На координатной плоскости изображены векторы <b>a</b> и <b>b</b>. Найдите их скалярное произведение <b>a</b>&nbsp;&middot;&nbsp;<b>b</b>.',
    answer: '12',
    solution: 'Определим координаты векторов по рисунку: a = (4 − 1; 5 − 1) = (3; 4), b = (6 − 2; 1 − 1) = (4; 0). Скалярное произведение: a · b = 3 · 4 + 4 · 0 = 12.',
    svg: () => makeGridSVG({
      xMin: -0.5, xMax: 7.5, yMin: -0.5, yMax: 6,
      draw: ({ sx, sy }) => ({
        over: `
          <line x1="${sx(1)}" y1="${sy(1)}" x2="${sx(4)}" y2="${sy(5)}" stroke="var(--chart-1)" stroke-width="2.5" marker-end="url(#vec-arrow-1)" />
          <text class="geom-text" x="${sx(2.1)}" y="${sy(3.5)}">a</text>
          <line x1="${sx(2)}" y1="${sy(1)}" x2="${sx(6)}" y2="${sy(1)}" stroke="var(--chart-2)" stroke-width="2.5" marker-end="url(#vec-arrow-2)" />
          <text class="geom-text" x="${sx(4)}" y="${sy(1.4)}">b</text>
        `
      })
    })
  },
  {
    id: 2, topic: 'length', topicLabel: 'Длина вектора',
    text: 'Даны векторы <b>a</b>(5;&nbsp;&minus;2) и <b>b</b>(3;&nbsp;8). Найдите длину вектора <b>a</b>&nbsp;+&nbsp;<b>b</b>.',
    answer: '10',
    solution: 'Найдём координаты суммы: a + b = (5 + 3; −2 + 8) = (8; 6). Длина вектора равна √(8² + 6²) = √(64 + 36) = √100 = 10.'
  },
  {
    id: 3, topic: 'length', topicLabel: 'Длина вектора',
    text: 'Начало вектора <b>a</b> находится в точке <i>A</i>(2;&nbsp;3), а конец — в точке <i>B</i>(8;&nbsp;11). Найдите длину вектора <b>a</b>.',
    answer: '10',
    solution: 'Координаты вектора AB = (8 − 2; 11 − 3) = (6; 8). Его длина: |AB| = √(6² + 8²) = √100 = 10.'
  },
  {
    id: 4, topic: 'dot', topicLabel: 'Скалярное произведение',
    text: 'Даны векторы <b>a</b>(1;&nbsp;2), <b>b</b>(3;&nbsp;&minus;6) и <b>c</b>(4;&nbsp;&minus;3). Найдите значение выражения (<b>a</b>&nbsp;+&nbsp;<b>b</b>)&nbsp;&middot;&nbsp;<b>c</b>.',
    answer: '28',
    solution: 'Сначала найдём сумму: a + b = (1 + 3; 2 − 6) = (4; −4). Теперь скалярное произведение: (4; −4) · (4; −3) = 4 · 4 + (−4) · (−3) = 16 + 12 = 28.'
  }
];
