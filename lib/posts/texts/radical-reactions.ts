export const RADICAL_REACTIONS_TEXT = `
  甲烷与氯气在光照下生成一氯甲烷及氯化氢。该反应为**自由基取代反应**，其机理如下。

  **链引发**

  :::
  {
    "m": [
      {
        "a": [
          {"x": 5, "y": 60, "l": "Cl", "clr": "var(--chem-green)", "i": "l", "p": 3},
          {"x": 72, "y": 60, "l": "Cl", "clr": "var(--chem-green)", "i": "r", "p": 3}
        ],
        "b": [
          {"b": 0, "e": 1, "i": "cl"}
        ]
      },
      {
        "a": [
          {"x": 215, "y": 60, "l": "Cl", "clr": "var(--chem-green)", "i": null, "p": 3, "r": 1, "h": 0}
        ]
      },
      {
        "a": [
          {"x": 295, "y": 60, "l": "Cl", "clr": "var(--chem-green)", "i": null, "p": 3, "r": 1, "h": 0}
        ]
      }
    ],
    "s": [
      {"t": "Pusher", "o1": "cl", "o2": "l", "e": 1},
      {"t": "Pusher", "o1": "cl", "o2": "r", "e": 1},
      {"t": "Line", "x1": 122, "x2": 168, "y1": 60, "y2": 60, "a": "synthetic"}
    ]
  }
  :::

  氯分子吸收光能，氯氯键断裂，两个<ce style="color: var(--chem-green);">氯原子</ce>各保留一个成键电子，称为**均裂**。所得含未成对电子的微粒称为**自由基**。图中单钩弯箭头表示一个电子的转移。

  **链增长**

  :::
  {
    "m": [
      {
        "a": [
          {"x": 0, "y": 60, "l": "Cl", "clr": "var(--chem-green)", "i": null, "p": 3, "r": 1, "h": 0},
          {"x": 68, "y": 60, "l": "H", "clr": "var(--chem-amber)"},
          {"x": 120, "y": 60, "l": "C", "clr": "var(--chem-blue)"}
        ],
        "b": [
          {"b": 1, "e": 2, "i": "ch"}
        ]
      },
      {
        "a": [
          {"x": 248, "y": 60, "l": "Cl", "clr": "var(--chem-green)"},
          {"x": 300, "y": 60, "l": "H", "clr": "var(--chem-amber)"},
          {"x": 376, "y": 60, "l": "C", "clr": "var(--chem-blue)", "i": null, "p": 0, "r": 1, "h": 3}
        ],
        "b": [
          {"b": 0, "e": 1}
        ]
      }
    ],
    "s": [
      {"t": "Line", "x1": 164, "x2": 207, "y1": 60, "y2": 60, "a": "synthetic"}
    ]
  }
  :::

  <ce style="color: var(--chem-green);">氯自由基</ce>夺取甲烷中的一个<ce style="color: var(--chem-amber);">氢原子</ce>。碳氢键均裂，其中一个电子与氯原子的未成对电子配对，形成氢氯键，另一电子留在碳原子上，生成<ce style="color: var(--chem-blue);">甲基自由基</ce>。

  :::
  {
    "m": [
      {
        "a": [
          {"x": 0, "y": 60, "l": "C", "clr": "var(--chem-blue)", "i": null, "p": 0, "r": 1, "h": 3},
          {"x": 70, "y": 60, "l": "Cl", "clr": "var(--chem-green)"},
          {"x": 130, "y": 60, "l": "Cl", "clr": "var(--chem-green)"}
        ],
        "b": [
          {"b": 1, "e": 2}
        ]
      },
      {
        "a": [
          {"x": 255, "y": 60, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 315, "y": 60, "l": "Cl", "clr": "var(--chem-green)"},
          {"x": 393, "y": 60, "l": "Cl", "clr": "var(--chem-green)", "i": null, "p": 3, "r": 1, "h": 0}
        ],
        "b": [
          {"b": 0, "e": 1}
        ]
      }
    ],
    "s": [
      {"t": "Line", "x1": 170, "x2": 211, "y1": 60, "y2": 60, "a": "synthetic"}
    ]
  }
  :::

  <ce style="color: var(--chem-blue);">甲基自由基</ce>与氯分子反应，生成一氯甲烷，同时产生新的<ce style="color: var(--chem-green);">氯自由基</ce>。以上两步相加即得总反应 $\\text{CH}_4+\\text{Cl}_2\\rightarrow\\text{CH}_3\\text{Cl}+\\text{HCl}$。由于氯自由基再生，光解一个氯分子可引发多次取代反应。

  **链终止**

  两个自由基的未成对电子配对形成共价键，反应不再产生新的自由基。例如：

  :::
  {
    "m": [
      {
        "a": [
          {"x": 0, "y": 60, "l": "C", "clr": "var(--chem-blue)", "i": null, "p": 0, "r": 1, "h": 3},
          {"x": 82, "y": 60, "l": "C", "clr": "var(--chem-blue)", "i": null, "p": 0, "r": 1, "h": 3}
        ]
      },
      {
        "a": [
          {"x": 234, "y": 60, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 300, "y": 60, "l": "C", "clr": "var(--chem-blue)"}
        ],
        "b": [
          {"b": 0, "e": 1, "clr": "var(--chem-blue)"}
        ]
      }
    ],
    "s": [
      {"t": "Line", "x1": 136, "x2": 183, "y1": 60, "y2": 60, "a": "synthetic"}
    ]
  }
  :::

  这也解释了甲烷氯代产物中有少量乙烷的原因。

  过氧化物存在时，丙烯与 $\\text{HBr}$ 加成的主要产物为 $1$-溴丙烷，不符合[「马氏规则」](/learn/markovnikov-rule)。过氧化物的氧氧键均裂，生成的自由基从 $\\text{HBr}$ 夺取氢原子，产生<ce style="color: var(--chem-green);">溴自由基</ce>。

  :::
  {
    "m": [
      {
        "a": [
          {"x": 0, "y": 80, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 48, "y": 53, "l": "C", "clr": "var(--chem-rust)"},
          {"x": 96, "y": 80, "l": "C"},
          {"x": 0, "y": 8, "l": "Br", "clr": "var(--chem-green)", "i": null, "p": 3, "r": 1, "h": 0}
        ],
        "b": [
          {"b": 0, "e": 1, "o": 2},
          {"b": 1, "e": 2}
        ]
      },
      {
        "a": [
          {"x": 228, "y": 80, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 276, "y": 53, "l": "C", "clr": "var(--chem-rust)", "i": null, "p": 0, "r": 1, "h": 1},
          {"x": 324, "y": 80, "l": "C"},
          {"x": 228, "y": 8, "l": "Br", "clr": "var(--chem-green)"}
        ],
        "b": [
          {"b": 0, "e": 1},
          {"b": 1, "e": 2},
          {"b": 0, "e": 3, "clr": "var(--chem-green)"}
        ]
      }
    ],
    "s": [
      {"t": "Line", "x1": 140, "x2": 185, "y1": 60, "y2": 60, "a": "synthetic"}
    ]
  }
  :::

  <ce style="color: var(--chem-green);">溴自由基</ce>加在<ce style="color: var(--chem-blue);">末端碳原子</ce>上，生成较稳定的<ce style="color: var(--chem-rust);">二级碳自由基</ce>。该自由基再从 $\\text{HBr}$ 夺取<ce style="color: var(--chem-amber);">氢原子</ce>，生成 $1$-溴丙烷，同时再生<ce style="color: var(--chem-green);">溴自由基</ce>。

  :::
  {
    "m": [
      {
        "a": [
          {"x": 0, "y": 85, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 48, "y": 58, "l": "C", "clr": "var(--chem-rust)", "i": null, "p": 0, "r": 1, "h": 1},
          {"x": 96, "y": 85, "l": "C"},
          {"x": 0, "y": 27, "l": "Br", "clr": "var(--chem-green)"},
          {"x": 100, "y": 4, "l": "H", "clr": "var(--chem-amber)"},
          {"x": 155, "y": 4, "l": "Br", "clr": "var(--chem-green)"}
        ],
        "b": [
          {"b": 0, "e": 1},
          {"b": 1, "e": 2},
          {"b": 0, "e": 3},
          {"b": 4, "e": 5}
        ]
      },
      {
        "a": [
          {"x": 268, "y": 85, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 316, "y": 58, "l": "C", "clr": "var(--chem-rust)"},
          {"x": 364, "y": 85, "l": "C"},
          {"x": 268, "y": 27, "l": "Br", "clr": "var(--chem-green)"},
          {"x": 316, "y": 4, "l": "H", "clr": "var(--chem-amber)"},
          {"x": 427, "y": 58, "l": "Br", "clr": "var(--chem-green)", "i": null, "p": 3, "r": 1, "h": 0}
        ],
        "b": [
          {"b": 0, "e": 1},
          {"b": 1, "e": 2},
          {"b": 0, "e": 3},
          {"b": 1, "e": 4, "clr": "var(--chem-amber)"}
        ]
      }
    ],
    "s": [
      {"t": "Line", "x1": 184, "x2": 227, "y1": 61, "y2": 61, "a": "synthetic"}
    ]
  }
  :::

  亲电加成时先加氢，生成二级碳正离子。自由基加成时先加溴，生成二级碳自由基。两种中间体的反应中心均为中间的碳原子，加成方向却相反。

  ||| some AC
  Q
  甲烷氯代反应中，下列属于链增长的有：
  Sol
  A、C 均消耗一个自由基并生成一个新的自由基，二者相加即为一氯甲烷进一步氯代生成二氯甲烷的反应。B 使两个自由基结合，属于链终止。
  A
  $\\text{Cl}\\cdot +\\text{CH}_3\\text{Cl}\\rightarrow\\text{HCl}+\\cdot \\text{CH}_2\\text{Cl}$
  B
  $\\cdot \\text{CH}_3+\\text{Cl}\\cdot \\rightarrow\\text{CH}_3\\text{Cl}$
  C
  $\\cdot \\text{CH}_2\\text{Cl}+\\text{Cl}_2\\rightarrow\\text{CH}_2\\text{Cl}_2+\\text{Cl}\\cdot $
  |||

  ||| one A
  Q
  等物质的量的 $\\text{CH}_4$、$\\text{CD}_4$ 与少量氯气光照反应，若检出下列哪种物质，可说明来自两种甲烷的甲基自由基发生了结合？
  Sol
  $\\text{CH}_3\\cdot$ 与 $\\text{CD}_3\\cdot$ 结合生成 $\\text{CH}_3\\text{CD}_3$。另两种产物仅由同种甲基自由基结合即可生成。
  A
  $\\text{CH}_3\\text{CD}_3$
  B
  $\\text{C}_2\\text{H}_6$
  C
  $\\text{C}_2\\text{D}_6$
  |||

  ||| one C
  Q
  过氧化物存在下，$2$-甲基丙烯与 $\\text{DBr}$ 发生自由基加成，主要产物为：
  Sol
  溴自由基先与末端碳原子成键，生成三级碳自由基。后者从 $\\text{DBr}$ 夺取氘原子，故氘与原双键中无氢的碳原子相连。
  A
  $\\text{CH}_2\\text{DCBr(CH}_3)_2$
  B
  $\\text{CH}_3\\text{CBr(CH}_3)_2$
  C
  $\\text{BrCH}_2\\text{CD(CH}_3)_2$
  |||
  `
