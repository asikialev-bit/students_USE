window.EGE_TASKS[8] = [
  // 1-2: Физический смысл (2)
  {
    id: 1, topic: 'phys', topicLabel: 'Физический смысл',
    text: 'Материальная точка <i>M</i> начинает движение из точки <i>A</i> и движется по прямой на протяжении 10 секунд. На рисунке показано, как менялось расстояние <i>s</i> (в метрах) от точки <i>A</i> до точки <i>M</i> со временем <i>t</i> (в секундах). Определите, сколько раз за время движения скорость точки <i>M</i> обращалась в ноль (начало и конец движения не учитывайте).',
    answer: '3',
    solution: 'Скорость точки равна производной расстояния по времени: v(t) = s\'(t). Она обращается в ноль в точках экстремума графика s(t). На интервале (0; 10) график имеет 3 экстремума: при t = 2, t = 5 и t = 8.',
    svg: () => makeGridSVG({
      xMin: -0.5, xMax: 11, yMin: -0.5, yMax: 6, xLabel: 't', yLabel: 's',
      draw: ({ sx, sy }) => {
        const pts = [[0, 0], [1, 2.5], [2, 4], [3.5, 2.4], [5, 1], [6.5, 3.2], [8, 5], [9, 3.6], [10, 2]];
        return {
          over: `<path class="curve-main" d="${smoothPath(pts, sx, sy)}" />
                 <circle class="pt-main" cx="${sx(0)}" cy="${sy(0)}" r="3.5"/>
                 <circle class="pt-main" cx="${sx(10)}" cy="${sy(2)}" r="3.5"/>
                 ${tickMarksX([2, 5, 8, 10], sx, sy)}`
        };
      }
    })
  },
  {
    id: 2, topic: 'phys', topicLabel: 'Физический смысл',
    text: 'Материальная точка движется прямолинейно по закону <i>x</i>(<i>t</i>) = <sup>1</sup>&frasl;<sub>3</sub><i>t</i><sup>3</sup> &minus; 2<i>t</i><sup>2</sup> + 6<i>t</i> + 3 (где <i>x</i> — координата в метрах, <i>t</i> — время в секундах, измеренное с начала движения). На схеме показана траектория и положения точки. Найдите скорость точки (в м/с) в момент времени <i>t</i> = 6 с.',
    answer: '18',
    solution: 'Найдём закон изменения скорости: v(t) = x\'(t) = t² − 4t + 6. Подставим t = 6: v(6) = 36 − 24 + 6 = 18 м/с.',
    svg: () => `<svg viewBox="0 0 360 160" class="w-full max-w-[380px] h-auto rounded-lg border border-[var(--border)] bg-[var(--background)] select-none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--chart-2, #ef4444)"/>
        </marker>
      </defs>
      <text x="18" y="26" font-size="12" fill="var(--muted-foreground)">Схема прямолинейного движения по оси Ox:</text>
      <line x1="24" y1="90" x2="336" y2="90" stroke="var(--foreground)" stroke-width="1.8" />
      <polygon points="342,90 334,86 334,94" fill="var(--foreground)" />
      <text x="338" y="108" font-size="12" font-style="italic" font-weight="600" fill="var(--foreground)">x, м</text>
      <circle cx="52" cy="90" r="4.5" fill="var(--chart-1, #3b82f6)" />
      <text x="52" y="110" font-size="11" text-anchor="middle" fill="var(--foreground)">x(0) = 3</text>
      <text x="52" y="74" font-size="11" text-anchor="middle" fill="var(--muted-foreground)">t = 0 с</text>
      <circle cx="145" cy="90" r="4.5" fill="var(--chart-1, #3b82f6)" />
      <text x="145" y="110" font-size="11" text-anchor="middle" fill="var(--foreground)">x(3) = 12</text>
      <text x="145" y="74" font-size="11" text-anchor="middle" fill="var(--muted-foreground)">t = 3 с</text>
      <circle cx="265" cy="90" r="5" fill="var(--chart-2, #ef4444)" />
      <text x="265" y="110" font-size="11" text-anchor="middle" font-weight="600" fill="var(--foreground)">x(6) = 39</text>
      <text x="265" y="74" font-size="11" text-anchor="middle" font-weight="600" fill="var(--chart-2, #ef4444)">t = 6 с</text>
      <line x1="265" y1="54" x2="318" y2="54" stroke="var(--chart-2, #ef4444)" stroke-width="2.2" marker-end="url(#arr)" />
      <text x="292" y="46" font-size="12" font-weight="600" text-anchor="middle" fill="var(--chart-2, #ef4444)">v(6) = ?</text>
    </svg>`
  },

  // 3-8: Геометрический смысл (6)
  {
    id: 3, topic: 'geom', topicLabel: 'Геометрический смысл',
    text: 'На рисунке изображены график функции <i>y</i> = <i>f</i>(<i>x</i>) и касательная к нему в точке с абсциссой <i>x</i><sub>0</sub>. Найдите значение производной функции <i>f</i>(<i>x</i>) в точке <i>x</i><sub>0</sub>.',
    answer: '1,5',
    solution: 'Значение производной в точке касания равно угловому коэффициенту касательной. На прямой отмечены две узловые точки (−2; −1) и (2; 5). Тогда f\'(x₀) = (5 − (−1)) / (2 − (−2)) = 6 / 4 = 1,5.',
    svg: () => makeGridSVG({
      xMin: -4, xMax: 5, yMin: -3, yMax: 6,
      draw: ({ sx, sy }) => {
        const curve = [[-3.2, 4.8], [-2, 2.2], [0, 2], [1.5, 3.8], [3, 4.2], [4, 1.5]];
        return {
          over: `<line class="curve-tangent" x1="${sx(-3.2)}" y1="${sy(-2.8)}" x2="${sx(2.6)}" y2="${sy(5.9)}" />
                 <path class="curve-main" d="${smoothPath(curve, sx, sy)}" />
                 <line class="curve-dashed" x1="${sx(-2)}" y1="${sy(-1)}" x2="${sx(2)}" y2="${sy(-1)}" />
                 <line class="curve-dashed" x1="${sx(2)}" y1="${sy(-1)}" x2="${sx(2)}" y2="${sy(5)}" />
                 <circle class="pt-dot" cx="${sx(-2)}" cy="${sy(-1)}" r="3.8"/>
                 <circle class="pt-dot" cx="${sx(2)}" cy="${sy(5)}" r="3.8"/>
                 <circle class="pt-main" cx="${sx(0)}" cy="${sy(2)}" r="3.8"/>
                 <text class="tick-label" x="${sx(0) - 14}" y="${sy(0) + 13}">x₀</text>`
        };
      }
    })
  },
  {
    id: 4, topic: 'geom', topicLabel: 'Геометрический смысл',
    text: 'На рисунке изображены график функции <i>y</i> = <i>f</i>(<i>x</i>) и касательная к нему в точке с абсциссой <i>x</i><sub>0</sub>. Найдите значение производной функции <i>f</i>(<i>x</i>) в точке <i>x</i><sub>0</sub>.',
    answer: '-0,75',
    solution: 'Касательная проходит через отмеченные узловые точки (−3; 5) и (5; −1). Угловой коэффициент: k = (−1 − 5) / (5 − (−3)) = −6 / 8 = −0,75.',
    svg: () => makeGridSVG({
      xMin: -4, xMax: 6, yMin: -2, yMax: 6,
      draw: ({ sx, sy }) => {
        const curve = [[-3.5, -1], [-1, 2.8], [1, 2], [3, -0.2], [5, 1.2]];
        return {
          over: `<line class="curve-tangent" x1="${sx(-3.8)}" y1="${sy(5.6)}" x2="${sx(5.8)}" y2="${sy(-1.6)}" />
                 <path class="curve-main" d="${smoothPath(curve, sx, sy)}" />
                 <line class="curve-dashed" x1="${sx(-3)}" y1="${sy(5)}" x2="${sx(-3)}" y2="${sy(-1)}" />
                 <line class="curve-dashed" x1="${sx(-3)}" y1="${sy(-1)}" x2="${sx(5)}" y2="${sy(-1)}" />
                 <circle class="pt-dot" cx="${sx(-3)}" cy="${sy(5)}" r="3.8"/>
                 <circle class="pt-dot" cx="${sx(5)}" cy="${sy(-1)}" r="3.8"/>
                 <circle class="pt-main" cx="${sx(1)}" cy="${sy(2)}" r="3.8"/>`
        };
      }
    })
  },
  {
    id: 5, topic: 'geom', topicLabel: 'Геометрический смысл',
    text: 'На рисунке изображены график функции <i>y</i> = <i>f</i>(<i>x</i>) и касательная к этому графику, проведённая в точке <i>x</i><sub>0</sub>. Уравнение касательной показано на рисунке. Найдите значение производной функции <i>f</i>(<i>x</i>) в точке <i>x</i><sub>0</sub>.',
    answer: '0,4',
    solution: 'Уравнение касательной имеет вид y = kx + b, где k = f\'(x₀). Из уравнения y = 0,4x + 3 получаем f\'(x₀) = 0,4.',
    svg: () => makeGridSVG({
      xMin: -4, xMax: 5, yMin: -1, yMax: 6,
      draw: ({ sx, sy }) => {
        const curve = [[-3.2, 4.8], [-1, 2.6], [1.2, 3.48], [3, 5.2], [4.2, 3.8]];
        return {
          over: `<line class="curve-tangent" x1="${sx(-3.8)}" y1="${sy(1.48)}" x2="${sx(4.8)}" y2="${sy(4.92)}" />
                 <path class="curve-main" d="${smoothPath(curve, sx, sy)}" />
                 <circle class="pt-dot" cx="${sx(1.2)}" cy="${sy(3.48)}" r="3.8"/>
                 <line class="curve-dashed" x1="${sx(1.2)}" y1="${sy(3.48)}" x2="${sx(1.2)}" y2="${sy(0)}" />
                 <text class="tick-label" x="${sx(1.2)}" y="${sy(0) + 12}" text-anchor="middle">x₀</text>
                 <text x="${sx(1.3)}" y="${sy(5.2)}" font-size="12" font-weight="600" fill="var(--chart-2, #ef4444)">y = 0,4x + 3</text>`
        };
      }
    })
  },
  {
    id: 6, topic: 'geom', topicLabel: 'Геометрический смысл',
    text: 'На рисунке изображены график функции <i>y</i> = <i>f</i>(<i>x</i>) и касательная к этому графику, проведённая в точке <i>x</i><sub>0</sub> = 2. Уравнение касательной показано на рисунке. Найдите значение функции <i>f</i>(<i>x</i><sub>0</sub>).',
    answer: '3',
    solution: 'В точке касания x₀ = 2 значения функции и касательной совпадают: f(2) = −1,5 · 2 + 6 = 3.',
    svg: () => makeGridSVG({
      xMin: -2, xMax: 6, yMin: -1, yMax: 7,
      draw: ({ sx, sy }) => {
        const curve = [[-1, 1.5], [0.5, 4.2], [2, 3], [3.5, 1.2], [5, 3.8]];
        return {
          over: `<line class="curve-tangent" x1="${sx(-0.5)}" y1="${sy(6.75)}" x2="${sx(4.5)}" y2="${sy(-0.75)}" />
                 <path class="curve-main" d="${smoothPath(curve, sx, sy)}" />
                 <circle class="pt-dot" cx="${sx(2)}" cy="${sy(3)}" r="3.8"/>
                 <line class="curve-dashed" x1="${sx(2)}" y1="${sy(3)}" x2="${sx(2)}" y2="${sy(0)}" />
                 <text class="tick-label" x="${sx(2)}" y="${sy(0) + 12}" text-anchor="middle">2</text>
                 <text x="${sx(2.4)}" y="${sy(5.4)}" font-size="12" font-weight="600" fill="var(--chart-2, #ef4444)">y = −1,5x + 6</text>`
        };
      }
    })
  },
  {
    id: 7, topic: 'geom', topicLabel: 'Геометрический смысл',
    text: 'На рисунке изображён график функции <i>y</i> = <i>f</i>&prime;(<i>x</i>) — производной функции <i>f</i>(<i>x</i>), определённой на интервале (&minus;6; 7). Найдите количество точек, в которых касательная к графику функции <i>f</i>(<i>x</i>) параллельна прямой <i>y</i> = 2<i>x</i> &minus; 5 или совпадает с ней.',
    answer: '4',
    solution: 'Угловой коэффициент прямой y = 2x − 5 равен 2. Касательная параллельна этой прямой там, где f\'(x) = 2. Прямая y = 2 пересекает график производной ровно в 4 точках.',
    svg: () => makeGridSVG({
      xMin: -6.5, xMax: 7.5, yMin: -2, yMax: 5,
      draw: ({ sx, sy }) => {
        const pts = [[-6, -1.2], [-4.5, 1], [-3, 3], [-1.5, 1.5], [0, 0], [1.5, 2.2], [3, 4], [4.5, 1.2], [6, -1], [7, -1.5]];
        return {
          over: `<line class="curve-dashed" x1="${sx(-6.5)}" y1="${sy(2)}" x2="${sx(7.5)}" y2="${sy(2)}" />
                 <text class="tick-label" x="${sx(0) - 10}" y="${sy(2) + 4}">2</text>
                 <path class="curve-main" d="${smoothPath(pts, sx, sy)}" />
                 ${openIntervalDots([[-6, -1.2], [7, -1.5]], sx, sy)}`
        };
      }
    })
  },
  {
    id: 8, topic: 'geom', topicLabel: 'Геометрический смысл',
    text: 'На рисунке изображён график функции <i>y</i> = <i>f</i>&prime;(<i>x</i>) — производной функции <i>f</i>(<i>x</i>), определённой на интервале (&minus;5; 6). Найдите абсциссу точки, в которой касательная к графику функции <i>f</i>(<i>x</i>) параллельна прямой <i>y</i> = &minus;3<i>x</i> + 8 или совпадает с ней.',
    answer: '2',
    solution: 'Ищем точку, где f\'(x) = −3. На графике уровень y = −3 достигается в единственной точке (2; −3). Следовательно, абсцисса равна 2.',
    svg: () => makeGridSVG({
      xMin: -5.5, xMax: 6.5, yMin: -4, yMax: 4,
      draw: ({ sx, sy }) => {
        const pts = [[-5, 3], [-3.5, 1], [-1.5, 1.5], [0, -1], [2, -3], [4, -0.5], [6, 3]];
        return {
          over: `<line class="curve-dashed" x1="${sx(-5.5)}" y1="${sy(-3)}" x2="${sx(6.5)}" y2="${sy(-3)}" />
                 <text class="tick-label" x="${sx(0) - 12}" y="${sy(-3) + 4}">−3</text>
                 <path class="curve-main" d="${smoothPath(pts, sx, sy)}" />
                 <circle class="pt-dot" cx="${sx(2)}" cy="${sy(-3)}" r="3.6"/>
                 ${tickMarksX([2], sx, sy)}
                 ${openIntervalDots([[-5, 3], [6, 3]], sx, sy)}`
        };
      }
    })
  },

  // 9-21: Применение производной (13)
  {
    id: 9, topic: 'study', topicLabel: 'Применение производной',
    text: 'На рисунке изображён график производной функции <i>f</i>(<i>x</i>), определённой на интервале (&minus;7; 8). Найдите количество точек максимума функции <i>f</i>(<i>x</i>) на отрезке [&minus;5; 6].',
    answer: '2',
    solution: 'Точки максимума соответствуют переходам f\'(x) с плюса на минус. На отрезке [−5; 6] такие переходы происходят в точках x ≈ −2,2 и x ≈ 3,8 — всего 2 точки.',
    svg: () => makeGridSVG({
      xMin: -7.5, xMax: 8.5, yMin: -3, yMax: 4,
      draw: ({ sx, sy }) => {
        const pts = [[-7, -2.2], [-5.5, 0], [-4, 2.8], [-2.2, 0], [-1, -2], [0.2, 0], [2, 2.8], [3.8, 0], [5, -2], [6.5, 0], [8, 2]];
        return {
          under: `<rect x="${sx(-5)}" y="${sy(4)}" width="${sx(6) - sx(-5)}" height="${sy(-3) - sy(4)}" fill="var(--primary)" fill-opacity="0.06"/>
                  <line class="curve-dashed" x1="${sx(-5)}" y1="${sy(4)}" x2="${sx(-5)}" y2="${sy(-3)}" />
                  <line class="curve-dashed" x1="${sx(6)}" y1="${sy(4)}" x2="${sx(6)}" y2="${sy(-3)}" />`,
          over: `<path class="curve-main" d="${smoothPath(pts, sx, sy)}" />
                 ${tickMarksX([-5, 6], sx, sy)}
                 ${openIntervalDots([[-7, -2.2], [8, 2]], sx, sy)}`
        };
      }
    })
  },
  {
    id: 10, topic: 'study', topicLabel: 'Применение производной',
    text: 'На рисунке изображён график производной функции <i>f</i>(<i>x</i>), определённой на интервале (&minus;7; 8). Найдите количество точек минимума функции <i>f</i>(<i>x</i>) на отрезке [&minus;6; 5].',
    answer: '2',
    solution: 'Точки минимума соответствуют смене знака производной с минуса на плюс. На отрезке [−6; 5] это происходит при x ≈ −2,8 и x = 2 (третий ноль около x = 6,5 лежит вне отрезка). Итого 2 точки.',
    svg: () => makeGridSVG({
      xMin: -7.5, xMax: 8.5, yMin: -3.5, yMax: 3.5,
      draw: ({ sx, sy }) => {
        const pts = [[-7, 2.2], [-5.5, 0], [-4, -2.5], [-2.8, 0], [-1.8, 2], [-0.5, 0], [0.8, -2], [2, 0], [3.4, 2.8], [4.7, 0], [5.6, -2], [6.6, 0], [8, 2.2]];
        return {
          under: `<rect x="${sx(-6)}" y="${sy(3.5)}" width="${sx(5) - sx(-6)}" height="${sy(-3.5) - sy(3.5)}" fill="var(--primary)" fill-opacity="0.06"/>
                  <line class="curve-dashed" x1="${sx(-6)}" y1="${sy(3.5)}" x2="${sx(-6)}" y2="${sy(-3.5)}" />
                  <line class="curve-dashed" x1="${sx(5)}" y1="${sy(3.5)}" x2="${sx(5)}" y2="${sy(-3.5)}" />`,
          over: `<path class="curve-main" d="${smoothPath(pts, sx, sy)}" />
                 ${tickMarksX([-6, 5], sx, sy)}
                 ${openIntervalDots([[-7, 2.2], [8, 2.2]], sx, sy)}`
        };
      }
    })
  },
  {
    id: 11, topic: 'study', topicLabel: 'Применение производной',
    text: 'На рисунке изображён график производной функции <i>f</i>(<i>x</i>), определённой на интервале (&minus;8; 8). Найдите количество точек экстремума функции <i>f</i>(<i>x</i>) на отрезке [&minus;6; 5].',
    answer: '4',
    solution: 'Точки экстремума — это нули производной со сменой знака. На отрезке [−6; 5] график пересекает ось Ox в точках x = −4, x = −1, x = 1 и x = 3 (точка x = 6 не входит в отрезок). Всего 4 точки.',
    svg: () => makeGridSVG({
      xMin: -8.5, xMax: 8.5, yMin: -3, yMax: 3.5,
      draw: ({ sx, sy }) => {
        const pts = [[-8, -2], [-5.5, -1.5], [-4, 0], [-2.5, 2], [-1, 0], [0, -1.8], [1, 0], [2, 2], [3, 0], [4.5, -2.2], [6, 0], [8, 2.2]];
        return {
          under: `<rect x="${sx(-6)}" y="${sy(3.5)}" width="${sx(5) - sx(-6)}" height="${sy(-3) - sy(3.5)}" fill="var(--primary)" fill-opacity="0.06"/>
                  <line class="curve-dashed" x1="${sx(-6)}" y1="${sy(3.5)}" x2="${sx(-6)}" y2="${sy(-3)}" />
                  <line class="curve-dashed" x1="${sx(5)}" y1="${sy(3.5)}" x2="${sx(5)}" y2="${sy(-3)}" />`,
          over: `<path class="curve-main" d="${smoothPath(pts, sx, sy)}" />
                 ${tickMarksX([-6, 5], sx, sy)}
                 ${openIntervalDots([[-8, -2], [8, 2.2]], sx, sy)}`
        };
      }
    })
  },
  {
    id: 12, topic: 'study', topicLabel: 'Применение производной',
    text: 'На рисунке изображён график функции <i>y</i> = <i>f</i>&prime;(<i>x</i>) — производной функции <i>f</i>(<i>x</i>), определённой на интервале (&minus;5; 7). Найдите точку минимума функции <i>f</i>(<i>x</i>).',
    answer: '3',
    solution: 'Точка минимума — точка, где производная меняет знак с минуса на плюс. На графике это происходит при x = 3 (при x = −2 производная меняет знак с плюса на минус — это точка максимума).',
    svg: () => makeGridSVG({
      xMin: -5.5, xMax: 7.5, yMin: -3, yMax: 4,
      draw: ({ sx, sy }) => {
        const pts = [[-5, 2], [-3.5, 2.5], [-2, 0], [0.5, -2.2], [3, 0], [5, 2.5], [7, 3]];
        return {
          over: `<path class="curve-main" d="${smoothPath(pts, sx, sy)}" />
                 ${tickMarksX([-2, 3], sx, sy)}
                 ${openIntervalDots([[-5, 2], [7, 3]], sx, sy)}`
        };
      }
    })
  },
  {
    id: 13, topic: 'study', topicLabel: 'Применение производной',
    text: 'На рисунке изображён график функции <i>y</i> = <i>f</i>&prime;(<i>x</i>) — производной функции <i>f</i>(<i>x</i>), определённой на интервале (&minus;6; 6). Найдите точку максимума функции <i>f</i>(<i>x</i>).',
    answer: '2',
    solution: 'В точке максимума производная меняет знак с плюса на минус. На графике это происходит в точке x = 2.',
    svg: () => makeGridSVG({
      xMin: -6.5, xMax: 6.5, yMin: -3, yMax: 4,
      draw: ({ sx, sy }) => {
        const pts = [[-6, -2], [-4.5, -1.8], [-3, 0], [-0.5, 2.6], [2, 0], [4, -2.2], [6, -2.5]];
        return {
          over: `<path class="curve-main" d="${smoothPath(pts, sx, sy)}" />
                 ${tickMarksX([-3, 2], sx, sy)}
                 ${openIntervalDots([[-6, -2], [6, -2.5]], sx, sy)}`
        };
      }
    })
  },
  {
    id: 14, topic: 'study', topicLabel: 'Применение производной',
    text: 'На рисунке изображён график функции <i>y</i> = <i>f</i>&prime;(<i>x</i>) — производной функции <i>f</i>(<i>x</i>), определённой на интервале (&minus;4; 8). В какой точке отрезка [&minus;1; 5] функция <i>f</i>(<i>x</i>) принимает наибольшее значение?',
    answer: '3',
    solution: 'На отрезке [−1; 3] производная неотрицательна, значит f(x) возрастает; на [3; 5] производная неположительна, значит f(x) убывает. Следовательно, наибольшее значение достигается при x = 3.',
    svg: () => makeGridSVG({
      xMin: -4.5, xMax: 8.5, yMin: -3, yMax: 4,
      draw: ({ sx, sy }) => {
        const pts = [[-4, -1.8], [-2, 0], [-1, 1.4], [1, 2.8], [3, 0], [5, -2.2], [7, -1.5], [8, -0.5]];
        return {
          under: `<rect x="${sx(-1)}" y="${sy(4)}" width="${sx(5) - sx(-1)}" height="${sy(-3) - sy(4)}" fill="var(--primary)" fill-opacity="0.06"/>
                  <line class="curve-dashed" x1="${sx(-1)}" y1="${sy(4)}" x2="${sx(-1)}" y2="${sy(-3)}" />
                  <line class="curve-dashed" x1="${sx(5)}" y1="${sy(4)}" x2="${sx(5)}" y2="${sy(-3)}" />`,
          over: `<path class="curve-main" d="${smoothPath(pts, sx, sy)}" />
                 ${tickMarksX([-1, 3, 5], sx, sy)}
                 ${openIntervalDots([[-4, -1.8], [8, -0.5]], sx, sy)}`
        };
      }
    })
  },
  {
    id: 15, topic: 'study', topicLabel: 'Применение производной',
    text: 'На рисунке изображён график функции <i>y</i> = <i>f</i>&prime;(<i>x</i>) — производной функции <i>f</i>(<i>x</i>), определённой на интервале (&minus;6; 6). В какой точке отрезка [&minus;2; 4] функция <i>f</i>(<i>x</i>) принимает наименьшее значение?',
    answer: '4',
    solution: 'На всём отрезке [−2; 4] график производной лежит ниже оси Ox (f\'(x) < 0), поэтому функция f(x) убывает на всём этом отрезке и принимает наименьшее значение в правом конце — при x = 4.',
    svg: () => makeGridSVG({
      xMin: -6.5, xMax: 6.5, yMin: -3.5, yMax: 3.5,
      draw: ({ sx, sy }) => {
        const pts = [[-6, 2], [-4.5, 1.5], [-3, 0], [-2, -1.2], [1, -2.4], [4, -1], [5, 0], [6, 1.8]];
        return {
          under: `<rect x="${sx(-2)}" y="${sy(3.5)}" width="${sx(4) - sx(-2)}" height="${sy(-3.5) - sy(3.5)}" fill="var(--primary)" fill-opacity="0.06"/>
                  <line class="curve-dashed" x1="${sx(-2)}" y1="${sy(3.5)}" x2="${sx(-2)}" y2="${sy(-3.5)}" />
                  <line class="curve-dashed" x1="${sx(4)}" y1="${sy(3.5)}" x2="${sx(4)}" y2="${sy(-3.5)}" />`,
          over: `<path class="curve-main" d="${smoothPath(pts, sx, sy)}" />
                 ${tickMarksX([-2, 4], sx, sy)}
                 ${openIntervalDots([[-6, 2], [6, 1.8]], sx, sy)}`
        };
      }
    })
  },
  {
    id: 16, topic: 'study', topicLabel: 'Применение производной',
    text: 'На рисунке изображён график производной функции <i>f</i>(<i>x</i>), определённой на интервале (&minus;7; 7). Найдите промежутки убывания функции <i>f</i>(<i>x</i>). В ответе укажите длину наибольшего из них.',
    answer: '5',
    solution: 'Функция убывает там, где f\'(x) ≤ 0: на отрезках [−7; −5] (длина 2), [−2; 3] (длина 5) и [5; 7] (длина 2). Наибольшая длина равна 5.',
    svg: () => makeGridSVG({
      xMin: -7.5, xMax: 7.5, yMin: -3, yMax: 3.5,
      draw: ({ sx, sy }) => {
        const pts = [[-7, -1.5], [-6, -1.8], [-5, 0], [-3.5, 2.2], [-2, 0], [0.5, -2.2], [3, 0], [4, 2], [5, 0], [6, -1.8], [7, -1.5]];
        return {
          over: `<path class="curve-main" d="${smoothPath(pts, sx, sy)}" />
                 ${tickMarksX([-5, -2, 3, 5], sx, sy)}
                 ${openIntervalDots([[-7, -1.5], [7, -1.5]], sx, sy)}`
        };
      }
    })
  },
  {
    id: 17, topic: 'study', topicLabel: 'Применение производной',
    text: 'На рисунке изображён график производной функции <i>f</i>(<i>x</i>), определённой на интервале (&minus;7; 7). Найдите промежутки возрастания функции <i>f</i>(<i>x</i>). В ответе укажите длину наибольшего из них.',
    answer: '6',
    solution: 'Функция возрастает там, где f\'(x) ≥ 0: на [−4; 2] (длина 6) и [4; 6] (длина 2). Наибольшая длина равна 6.',
    svg: () => makeGridSVG({
      xMin: -7.5, xMax: 7.5, yMin: -3, yMax: 3.5,
      draw: ({ sx, sy }) => {
        const pts = [[-7, -2], [-5.5, -2.2], [-4, 0], [-1, 2.6], [2, 0], [3, -1.8], [4, 0], [5, 1.8], [6, 0], [7, -1.8]];
        return {
          over: `<path class="curve-main" d="${smoothPath(pts, sx, sy)}" />
                 ${tickMarksX([-4, 2, 4, 6], sx, sy)}
                 ${openIntervalDots([[-7, -2], [7, -1.8]], sx, sy)}`
        };
      }
    })
  },
  {
    id: 18, topic: 'study', topicLabel: 'Применение производной',
    text: 'На рисунке изображён график функции <i>y</i> = <i>f</i>(<i>x</i>) и восемь точек на оси абсцисс: <i>x</i><sub>1</sub>, <i>x</i><sub>2</sub>, ..., <i>x</i><sub>8</sub>. В скольких из этих точек производная функции <i>f</i>(<i>x</i>) отрицательна?',
    answer: '5',
    solution: 'Производная отрицательна в тех точках, где функция убывает. Из отмеченных на оси Ox точек на участках убывания лежат x₂, x₃, x₅, x₆ и x₇ — всего 5 точек.',
    svg: () => makeGridSVG({
      xMin: -5.5, xMax: 8.5, yMin: -3, yMax: 4,
      draw: ({ sx, sy }) => {
        const pts = [[-5, -1], [-3.2, 2.8], [-1, 0], [0.5, -2.2], [2.4, 2.6], [5, 0], [6.5, -2.2], [8, 0.5]];
        const marks = [
          { x: -4.2, y: 1.2, lbl: 'x₁' },
          { x: -2.2, y: 1.8, lbl: 'x₂' },
          { x: -0.7, y: -0.6, lbl: 'x₃' },
          { x: 1.4, y: 0.4, lbl: 'x₄' },
          { x: 3.3, y: 2.0, lbl: 'x₅' },
          { x: 4.5, y: 0.7, lbl: 'x₆' },
          { x: 5.7, y: -1.1, lbl: 'x₇' },
          { x: 7.4, y: -0.8, lbl: 'x₈' }
        ];
        let over = `<path class="curve-main" d="${smoothPath(pts, sx, sy)}" />`;
        for (const m of marks) {
          over += `<line class="curve-dashed" x1="${sx(m.x).toFixed(1)}" y1="${sy(0)}" x2="${sx(m.x).toFixed(1)}" y2="${sy(m.y).toFixed(1)}" />
                   <circle class="pt-dot" cx="${sx(m.x).toFixed(1)}" cy="${sy(0)}" r="3.2" />
                   <text class="tick-label" x="${sx(m.x).toFixed(1)}" y="${sy(0) + 14}" text-anchor="middle">${m.lbl}</text>`;
        }
        return { over };
      }
    })
  },
  {
    id: 19, topic: 'study', topicLabel: 'Применение производной',
    text: 'На рисунке изображён график функции <i>y</i> = <i>f</i>(<i>x</i>), определённой на интервале (&minus;6; 7). Найдите количество целых точек, в которых производная функции <i>f</i>(<i>x</i>) положительна.',
    answer: '5',
    solution: 'Производная положительна на интервалах возрастания функции: (−6; −3) и (1; 5). Целые точки внутри этих интервалов: −5, −4, 2, 3 и 4 (в точках экстремума −3, 1 и 5 производная равна 0). Всего 5 точек.',
    svg: () => makeGridSVG({
      xMin: -6.5, xMax: 7.5, yMin: -3, yMax: 4,
      draw: ({ sx, sy }) => {
        const pts = [[-6, -2], [-4.5, 0.5], [-3, 2.8], [-1, 0.2], [1, -2.2], [3, 0.5], [5, 3], [6, 1.5], [7, -1]];
        return {
          over: `<path class="curve-main" d="${smoothPath(pts, sx, sy)}" />
                 <line class="curve-dashed" x1="${sx(-3)}" y1="${sy(2.8)}" x2="${sx(-3)}" y2="${sy(0)}" />
                 <line class="curve-dashed" x1="${sx(1)}" y1="${sy(-2.2)}" x2="${sx(1)}" y2="${sy(0)}" />
                 <line class="curve-dashed" x1="${sx(5)}" y1="${sy(3)}" x2="${sx(5)}" y2="${sy(0)}" />
                 ${tickMarksX([-3, 1, 5], sx, sy)}
                 ${openIntervalDots([[-6, -2], [7, -1]], sx, sy)}`
        };
      }
    })
  },
  {
    id: 20, topic: 'study', topicLabel: 'Применение производной',
    text: 'На рисунке изображён график функции <i>y</i> = <i>f</i>(<i>x</i>), определённой на интервале (&minus;7; 7). Найдите количество точек на отрезке [&minus;5; 6], в которых производная функции <i>f</i>(<i>x</i>) равна 0.',
    answer: '4',
    solution: 'Производная равна нулю в точках экстремума функции f(x). На отрезке [−5; 6] график имеет 4 экстремума: при x = −4, x = −1, x = 2 и x = 5 (точка x = −6 лежит вне отрезка).',
    svg: () => makeGridSVG({
      xMin: -7.5, xMax: 7.5, yMin: -3, yMax: 3.5,
      draw: ({ sx, sy }) => {
        const pts = [[-7, 1], [-6, -1.8], [-4, 2.5], [-1, -2], [2, 2.4], [5, -1.8], [7, 1.5]];
        return {
          under: `<rect x="${sx(-5)}" y="${sy(3.5)}" width="${sx(6) - sx(-5)}" height="${sy(-3) - sy(3.5)}" fill="var(--primary)" fill-opacity="0.06"/>
                  <line class="curve-dashed" x1="${sx(-5)}" y1="${sy(3.5)}" x2="${sx(-5)}" y2="${sy(-3)}" />
                  <line class="curve-dashed" x1="${sx(6)}" y1="${sy(3.5)}" x2="${sx(6)}" y2="${sy(-3)}" />`,
          over: `<path class="curve-main" d="${smoothPath(pts, sx, sy)}" />
                 ${tickMarksX([-5, 6], sx, sy)}
                 ${openIntervalDots([[-7, 1], [7, 1.5]], sx, sy)}`
        };
      }
    })
  },
  {
    id: 21, topic: 'study', topicLabel: 'Применение производной',
    text: 'На рисунке изображён график функции <i>y</i> = <i>f</i>&prime;(<i>x</i>) — производной функции <i>f</i>(<i>x</i>), определённой на интервале (&minus;5; 7). В какой точке отрезка [&minus;2; 5] функция <i>f</i>(<i>x</i>) принимает наименьшее значение?',
    answer: '2',
    solution: 'На отрезке [−2; 2] производная неположительна (функция f(x) убывает), а на [2; 5] — неотрицательна (функция f(x) возрастает). Значит, в точке x = 2 достигается наименьшее значение на отрезке [−2; 5].',
    svg: () => makeGridSVG({
      xMin: -5.5, xMax: 7.5, yMin: -3, yMax: 3.5,
      draw: ({ sx, sy }) => {
        const pts = [[-5, 1.8], [-3.5, 0], [-2, -1.8], [0, -2.2], [2, 0], [3.8, 2.2], [5, 1.6], [7, 0.5]];
        return {
          under: `<rect x="${sx(-2)}" y="${sy(3.5)}" width="${sx(5) - sx(-2)}" height="${sy(-3) - sy(3.5)}" fill="var(--primary)" fill-opacity="0.06"/>
                  <line class="curve-dashed" x1="${sx(-2)}" y1="${sy(3.5)}" x2="${sx(-2)}" y2="${sy(-3)}" />
                  <line class="curve-dashed" x1="${sx(5)}" y1="${sy(3.5)}" x2="${sx(5)}" y2="${sy(-3)}" />`,
          over: `<path class="curve-main" d="${smoothPath(pts, sx, sy)}" />
                 ${tickMarksX([-2, 2, 5], sx, sy)}
                 ${openIntervalDots([[-5, 1.8], [7, 0.5]], sx, sy)}`
        };
      }
    })
  },

  // 22-23: Первообразная и интегралы (2)
  {
    id: 22, topic: 'integral', topicLabel: 'Первообразная и интегралы',
    text: 'На рисунке изображён график некоторой функции <i>y</i> = <i>f</i>(<i>x</i>). Функция <i>F</i>(<i>x</i>) = <i>x</i><sup>3</sup> &minus; 6<i>x</i><sup>2</sup> + 13<i>x</i> &minus; 4 — одна из первообразных функции <i>f</i>(<i>x</i>). Найдите площадь закрашенной фигуры.',
    answer: '12',
    solution: 'Площадь криволинейной трапеции на отрезке [1; 4] равна F(4) − F(1). Вычислим: F(4) = 64 − 96 + 52 − 4 = 16; F(1) = 1 − 6 + 13 − 4 = 4. Тогда S = 16 − 4 = 12.',
    svg: () => makeGridSVG({
      xMin: -0.5, xMax: 5.5, yMin: -1, yMax: 14, step: 2,
      draw: ({ sx, sy }) => {
        const pts = [];
        for (let x = 0.2; x <= 4.3; x += 0.2) {
          pts.push([x, 3 * x * x - 12 * x + 13]);
        }
        const areaPts = [[1, 0]];
        for (let x = 1; x <= 4.001; x += 0.2) {
          areaPts.push([x, 3 * x * x - 12 * x + 13]);
        }
        areaPts.push([4, 0]);
        return {
          under: `<path class="area-fill" d="${polyPath(areaPts, sx, sy)} Z" />`,
          over: `<path class="curve-main" d="${polyPath(pts, sx, sy)}" />
                 <line class="curve-dashed" x1="${sx(1)}" y1="${sy(0)}" x2="${sx(1)}" y2="${sy(4)}" />
                 <line class="curve-dashed" x1="${sx(4)}" y1="${sy(0)}" x2="${sx(4)}" y2="${sy(13)}" />
                 ${tickMarksX([1, 4], sx, sy)}`
        };
      }
    })
  },
  {
    id: 23, topic: 'integral', topicLabel: 'Первообразная и интегралы',
    text: 'На рисунке изображён график некоторой функции <i>y</i> = <i>f</i>(<i>x</i>) (два луча с общей начальной точкой). Пользуясь рисунком, вычислите <i>F</i>(8) &minus; <i>F</i>(2), где <i>F</i>(<i>x</i>) — одна из первообразных функции <i>f</i>(<i>x</i>).',
    answer: '15',
    solution: 'Разность F(8) − F(2) равна площади треугольника под графиком функции f(x) на отрезке [2; 8]. Основание треугольника равно 8 − 2 = 6, высота равна 5. Площадь S = ½ · 6 · 5 = 15.',
    svg: () => makeGridSVG({
      xMin: -0.5, xMax: 10.5, yMin: -2.5, yMax: 6.5,
      draw: ({ sx, sy }) => {
        const areaPts = [[2, 0], [5, 5], [8, 0]];
        const rayLeft = [[5, 5], [0.8, -2]];
        const rayRight = [[5, 5], [9.2, -2]];
        return {
          under: `<path class="area-fill" d="${polyPath(areaPts, sx, sy)} Z" />`,
          over: `<path class="curve-main" d="${polyPath(rayLeft, sx, sy)}" />
                 <path class="curve-main" d="${polyPath(rayRight, sx, sy)}" />
                 <circle class="pt-main" cx="${sx(5)}" cy="${sy(5)}" r="3.6" />
                 <line class="curve-dashed" x1="${sx(5)}" y1="${sy(5)}" x2="${sx(0)}" y2="${sy(5)}" />
                 <text class="tick-label" x="${sx(0) - 10}" y="${sy(5) + 4}">5</text>
                 ${tickMarksX([2, 5, 8], sx, sy)}`
        };
      }
    })
  }
];
