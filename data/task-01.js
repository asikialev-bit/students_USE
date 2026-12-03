window.EGE_TASKS[1] = [
  {
    id: 1, topic: 'triangles', topicLabel: 'Треугольники',
    text: 'В прямоугольном треугольнике <i>ABC</i> угол <i>C</i> равен 90&deg;, гипотенуза <i>AB</i> = 10, cos&nbsp;<i>A</i> = 0,6. Найдите длину катета <i>BC</i>.',
    answer: '8',
    solution: 'Найдём прилежащий катет AC = AB · cos A = 10 · 0,6 = 6. По теореме Пифагора BC = √(AB² − AC²) = √(100 − 36) = √64 = 8.',
    svg: () => makeDiagramSVG({
      width: 320, height: 200,
      content: `
        <polygon class="geom-shape" points="75,165 270,165 75,45" />
        <polyline points="75,149 91,149 91,165" fill="none" stroke="var(--foreground)" stroke-width="1.5"/>
        <text class="geom-text" x="58" y="172">C</text>
        <text class="geom-text" x="277" y="172">A</text>
        <text class="geom-text" x="60" y="42">B</text>
        <text class="geom-sub" x="182" y="96">AB = 10</text>
        <text class="geom-sub" x="64" y="110" text-anchor="end">BC = ?</text>
      `
    })
  },
  {
    id: 2, topic: 'circles', topicLabel: 'Окружность',
    text: 'Точки <i>A</i>, <i>B</i>, <i>C</i> лежат на окружности с центром <i>O</i>. Центральный угол <i>AOB</i> равен 114&deg;. Найдите величину вписанного угла <i>ACB</i> (в градусах).',
    answer: '57',
    solution: 'Вписанный угол ACB равен половине центрального угла AOB, опирающегося на ту же дугу AB: ∠ACB = 114° / 2 = 57°.',
    svg: () => makeDiagramSVG({
      width: 300, height: 210,
      content: `
        <circle cx="150" cy="105" r="76" fill="none" stroke="var(--chart-1)" stroke-width="2.2"/>
        <polygon class="geom-aux" points="88,149 150,105 212,149" />
        <polygon class="geom-shape" points="88,149 132,31 212,149" />
        <circle cx="150" cy="105" r="3.5" fill="var(--foreground)"/>
        <text class="geom-text" x="155" y="101">O</text>
        <text class="geom-text" x="72" y="160">A</text>
        <text class="geom-text" x="218" y="160">B</text>
        <text class="geom-text" x="128" y="23">C</text>
        <text class="geom-sub" x="132" y="132">114°</text>
      `
    })
  },
  {
    id: 3, topic: 'quads', topicLabel: 'Четырёхугольники',
    text: 'Средняя линия трапеции равна 11, а меньшее основание равно 7. Найдите большее основание трапеции.',
    answer: '15',
    solution: 'Средняя линия трапеции равна полусумме оснований: (7 + b) / 2 = 11, откуда 7 + b = 22 и b = 15.',
    svg: () => makeDiagramSVG({
      width: 320, height: 190,
      content: `
        <polygon class="geom-shape" points="95,45 215,45 275,150 45,150" />
        <line class="geom-aux" x1="70" y1="97.5" x2="245" y2="97.5" />
        <text class="geom-text" x="150" y="37" text-anchor="middle">7</text>
        <text class="geom-sub" x="155" y="90" text-anchor="middle">11</text>
        <text class="geom-text" x="160" y="170" text-anchor="middle">?</text>
      `
    })
  },
  {
    id: 4, topic: 'quads', topicLabel: 'Четырёхугольники',
    text: 'Сторона ромба равна 10, а острый угол равен 30&deg;. Найдите площадь ромба.',
    answer: '50',
    solution: 'Площадь ромба равна S = a² · sin α = 10² · sin 30° = 100 · 0,5 = 50.',
    svg: () => makeDiagramSVG({
      width: 320, height: 180,
      content: `
        <polygon class="geom-shape" points="95,50 245,50 205,135 55,135" />
        <text class="geom-sub" x="170" y="42" text-anchor="middle">10</text>
        <text class="geom-sub" x="78" y="125">30°</text>
      `
    })
  }
];
