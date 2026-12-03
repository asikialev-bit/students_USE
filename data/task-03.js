window.EGE_TASKS[3] = [
  {
    id: 1, topic: 'volumes', topicLabel: 'Объёмы тел',
    text: 'Цилиндр и конус имеют общее основание и общую высоту. Объём конуса равен 24. Найдите объём цилиндра.',
    answer: '72',
    solution: 'Объём цилиндра в 3 раза больше объёма конуса с теми же основанием и высотой: V_цил = 3 · 24 = 72.',
    svg: () => makeDiagramSVG({
      width: 280, height: 210,
      content: `
        <ellipse cx="140" cy="48" rx="64" ry="18" fill="none" stroke="var(--chart-1)" stroke-width="2"/>
        <line x1="76" y1="48" x2="76" y2="165" stroke="var(--chart-1)" stroke-width="2"/>
        <line x1="204" y1="48" x2="204" y2="165" stroke="var(--chart-1)" stroke-width="2"/>
        <ellipse cx="140" cy="165" rx="64" ry="18" class="geom-shape"/>
        <line class="geom-aux" x1="76" y1="165" x2="140" y2="48" />
        <line class="geom-aux" x1="204" y1="165" x2="140" y2="48" />
        <line class="curve-dashed" x1="140" y1="48" x2="140" y2="165" />
      `
    })
  },
  {
    id: 2, topic: 'polyhedra', topicLabel: 'Многогранники',
    text: 'Два ребра прямоугольного параллелепипеда, выходящие из одной вершины, равны 3 и 4, а третье ребро равно 12. Найдите длину диагонали этого параллелепипеда.',
    answer: '13',
    solution: 'Квадрат диагонали прямоугольного параллелепипеда равен сумме квадратов трёх его измерений: d = √(3² + 4² + 12²) = √(9 + 16 + 144) = √169 = 13.',
    svg: () => makeDiagramSVG({
      width: 300, height: 200,
      content: `
        <polygon class="geom-shape" points="65,75 185,75 185,165 65,165" />
        <polyline points="65,75 110,40 230,40 185,75" fill="none" stroke="var(--chart-1)" stroke-width="2"/>
        <polyline points="230,40 230,130 185,165" fill="none" stroke="var(--chart-1)" stroke-width="2"/>
        <polyline class="curve-dashed" points="65,165 110,130 230,130" />
        <line class="curve-dashed" x1="110" y1="40" x2="110" y2="130" />
        <line class="geom-aux" x1="65" y1="165" x2="230" y2="40" />
        <text class="geom-sub" x="125" y="180" text-anchor="middle">4</text>
        <text class="geom-sub" x="52" y="122">12</text>
        <text class="geom-sub" x="212" y="156">3</text>
      `
    })
  },
  {
    id: 3, topic: 'volumes', topicLabel: 'Объёмы тел',
    text: 'Во сколько раз увеличится объём шара, если его радиус увеличить в 3 раза?',
    answer: '27',
    solution: 'Объём шара пропорционален кубу его радиуса: V = 4/3 · πR³. При увеличении радиуса в 3 раза объём увеличится в 3³ = 27 раз.'
  },
  {
    id: 4, topic: 'polyhedra', topicLabel: 'Многогранники',
    text: 'В правильной четырёхугольной пирамиде <i>SABCD</i> точка <i>O</i> — центр основания, <i>S</i> — вершина, <i>SO</i> = 4, сторона основания равна 6. Найдите объём пирамиды.',
    answer: '48',
    solution: 'Основание — квадрат со стороной 6, его площадь S_осн = 6² = 36. Объём пирамиды: V = 1/3 · S_осн · SO = 1/3 · 36 · 4 = 48.'
  }
];
