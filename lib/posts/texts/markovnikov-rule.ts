export const MARKOVNIKOV_RULE_TEXT = `
  丙烯与 $\\text{HBr}$ 加成，主要生成 $2$-溴丙烷，仅生成少量 $1$-溴丙烷。即不对称烯烃与卤化氢加成时，氢原子主要加在双键两端含氢较多的碳原子上，称为**马氏规则**。

  <span id="propene">该反应为亲电加成</span>。碳碳双键的 $π$ 电子对与<ce style="color: var(--chem-amber);">氢原子</ce>成键，$\\text{H}{-}\\text{Br}$ 键异裂生成<ce style="color: var(--chem-green);">溴离子</ce>。根据成键位置的不同，可能产生两种碳正离子中间体。

  :::
  {
    "m": [
      {
        "a": [
          {"x": 0, "y": 90, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 48, "y": 62, "l": "C", "clr": "var(--chem-rust)"},
          {"x": 96, "y": 90, "l": "C"},
          {"x": 0, "y": 8, "l": "H", "clr": "var(--chem-amber)", "i": "h"},
          {"x": 57, "y": 8, "l": "Br", "clr": "var(--chem-green)", "i": "br", "p": 3}
        ],
        "b": [
          {"b": 0, "e": 1, "o": 2, "i": "pi"},
          {"b": 1, "e": 2},
          {"b": 3, "e": 4, "i": "hb"}
        ]
      },
      {
        "a": [
          {"x": 212, "y": 90, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 260, "y": 62, "l": "C", "clr": "var(--chem-rust)", "c": 1},
          {"x": 308, "y": 90, "l": "C"},
          {"x": 212, "y": 8, "l": "H", "clr": "var(--chem-amber)"},
          {"x": 357, "y": 12, "l": "Br", "clr": "var(--chem-green)", "c": -1, "i": null, "p": 4}
        ],
        "b": [
          {"b": 0, "e": 1},
          {"b": 1, "e": 2},
          {"b": 0, "e": 3, "clr": "var(--chem-amber)"}
        ]
      }
    ],
    "s": [
      {"t": "Pusher", "o1": "pi", "o2": "h", "e": 2},
      {"t": "Pusher", "o1": "hb", "o2": "br", "e": 2},
      {"t": "Line", "x1": 125, "x2": 172, "y1": 70, "y2": 70, "a": "synthetic"}
    ]
  }
  :::

  :::
  {
    "m": [
      {
        "a": [
          {"x": 0, "y": 90, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 48, "y": 62, "l": "C", "clr": "var(--chem-rust)"},
          {"x": 96, "y": 90, "l": "C"},
          {"x": 48, "y": 8, "l": "H", "clr": "var(--chem-amber)", "i": "h"},
          {"x": 105, "y": 8, "l": "Br", "clr": "var(--chem-green)", "i": "br", "p": 3}
        ],
        "b": [
          {"b": 0, "e": 1, "o": 2, "i": "pi"},
          {"b": 1, "e": 2},
          {"b": 3, "e": 4, "i": "hb"}
        ]
      },
      {
        "a": [
          {"x": 212, "y": 90, "l": "C", "clr": "var(--chem-blue)", "c": 1},
          {"x": 260, "y": 62, "l": "C", "clr": "var(--chem-rust)"},
          {"x": 308, "y": 90, "l": "C"},
          {"x": 260, "y": 8, "l": "H", "clr": "var(--chem-amber)"},
          {"x": 357, "y": 12, "l": "Br", "clr": "var(--chem-green)", "c": -1, "i": null, "p": 4}
        ],
        "b": [
          {"b": 0, "e": 1},
          {"b": 1, "e": 2},
          {"b": 1, "e": 3, "clr": "var(--chem-amber)"}
        ]
      }
    ],
    "s": [
      {"t": "Pusher", "o1": "pi", "o2": "h", "e": 2},
      {"t": "Pusher", "o1": "hb", "o2": "br", "e": 2},
      {"t": "Line", "x1": 125, "x2": 172, "y1": 70, "y2": 70, "a": "synthetic"}
    ]
  }
  :::

  上图中，<ce style="color: var(--chem-amber);">氢原子</ce>加在<ce style="color: var(--chem-blue);">末端碳原子</ce>上，生成的<ce style="color: var(--chem-rust);">正碳</ce>与两个甲基相连。下图中，<ce style="color: var(--chem-blue);">正碳</ce>仅与一个乙基相连。由于烷基的给电子诱导效应及超共轭效应，二级碳正离子较一级碳正离子稳定，形成前者的活化能较低。

  <ce style="color: var(--chem-green);">溴离子</ce>再以孤对电子进攻<ce style="color: var(--chem-rust);">正碳</ce>，生成 $2$-溴丙烷。

  :::
  {
    "m": [
      {
        "a": [
          {"x": 0, "y": 90, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 48, "y": 62, "l": "C", "clr": "var(--chem-rust)", "c": 1, "i": "cat"},
          {"x": 96, "y": 90, "l": "C"},
          {"x": 0, "y": 8, "l": "H", "clr": "var(--chem-amber)"},
          {"x": 85, "y": 0, "l": "Br", "clr": "var(--chem-green)", "c": -1, "i": "br", "p": 4}
        ],
        "b": [
          {"b": 0, "e": 1},
          {"b": 1, "e": 2},
          {"b": 0, "e": 3}
        ]
      },
      {
        "a": [
          {"x": 210, "y": 90, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 258, "y": 62, "l": "C", "clr": "var(--chem-rust)"},
          {"x": 306, "y": 90, "l": "C"},
          {"x": 210, "y": 8, "l": "H", "clr": "var(--chem-amber)"},
          {"x": 258, "y": 8, "l": "Br", "clr": "var(--chem-green)"}
        ],
        "b": [
          {"b": 0, "e": 1},
          {"b": 1, "e": 2},
          {"b": 0, "e": 3},
          {"b": 1, "e": 4, "clr": "var(--chem-green)"}
        ]
      }
    ],
    "s": [
      {"t": "Pusher", "o1": "br", "o2": "cat", "e": 2},
      {"t": "Line", "x1": 130, "x2": 175, "y1": 70, "y2": 70, "a": "synthetic"}
    ]
  }
  :::

  对于双键两端含氢数相等的烯烃，也可通过比较[碳正离子中间体的稳定性](/learn/carbanion-carbocation-stability#alkyl)判断加成方向。

  ||| one A
  Q
  下列烯烃与 $\\text{HBr}$ 发生亲电加成，主要产物为：

  :::
  {
    "m": [
      {
        "a": [
          {"x": 50, "y": 15, "l": "C"},
          {"x": 89, "y": 38, "l": "C"},
          {"x": 89, "y": 82, "l": "C"},
          {"x": 50, "y": 105, "l": "C"},
          {"x": 11, "y": 83, "l": "C"},
          {"x": 11, "y": 38, "l": "C"},
          {"x": 135, "y": 61},
          {"x": 181, "y": 35},
          {"x": 226, "y": 61}
        ],
        "b": [
          {"b": 0, "e": 1, "o": 2},
          {"b": 1, "e": 2},
          {"b": 2, "e": 3, "o": 2},
          {"b": 3, "e": 4},
          {"b": 4, "e": 5, "o": 2},
          {"b": 5, "e": 0},
          {"b": 1, "e": 6},
          {"b": 6, "e": 7, "o": 2},
          {"b": 7, "e": 8}
        ]
      }
    ]
  }
  :::
  Sol
  苯环直接相连的碳原子带正电时，其空 $p$ 轨道与苯环共轭，正电荷可分散至苯环的邻、对位，故主要生成 A。
  A
  $\\text{C}_6\\text{H}_5\\text{CHBrCH}_2\\text{CH}_3$
  B
  $\\text{C}_6\\text{H}_5\\text{CH}_2\\text{CHBrCH}_3$
  |||

  ||| one B
  Q
  下列烯烃与 $\\text{DBr}$ 发生亲电加成，主要产物中 $\\text{D}$ 与哪个碳原子相连？

  :::
  {
    "m": [
      {
        "a": [
          {"x": 0, "y": 60, "l": "C"},
          {"x": 52, "y": 60, "l": "C"},
          {"x": 96, "y": 33, "l": "C"},
          {"x": 96, "y": 87, "l": "C"}
        ],
        "b": [
          {"b": 0, "e": 1, "o": 2},
          {"b": 1, "e": 2},
          {"b": 1, "e": 3}
        ]
      }
    ]
  }
  :::
  Sol
  氘加在末端碳上，生成三级碳正离子，再结合 $\\text{Br}^-$ 得 $\\text{CH}_2\\text{DCBr(CH}_3)_2$。
  A
  双键中间的无氢碳原子
  B
  双键末端的亚甲基碳原子
  C
  甲基碳原子
  |||

  ||| one C
  Q
  丙烯在酸催化下与水加成，若用 $\\text{H}_2{}^{18}\\text{O}$，忽略同位素交换，主要产物为：
  Sol
  丙烯先结合质子生成异丙基正离子，水的氧原子与正碳成键，失去质子后得到氧被标记的 $2$-丙醇。
  A
  $\\text{CH}_3\\text{CH}_2\\text{CH}_2{}^{18}\\text{OH}$
  B
  $\\text{CH}_3\\text{CH(OH)CH}_3$
  C
  $\\text{CH}_3\\text{CH}({}^{18}\\text{OH})\\text{CH}_3$
  |||
  `
