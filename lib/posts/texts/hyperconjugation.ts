export const HYPERCONJUGATION_TEXT = `
  [「共轭效应」](/learn/conjugation)中，烯丙基正离子的空 $p$ 轨道与相邻的 $π$ 键共轭。乙基正离子中虽无 $π$ 键，甲基的碳氢键也能参与电子离域。

  乙基正离子中，<ce style="color: var(--chem-rust);">带正电荷的碳原子</ce>为 $sp^2$ 杂化，有一个垂直于其三根 $σ$ 键所在平面的空 $p$ 轨道。相邻甲基上与该轨道取向适宜的<ce style="color: var(--chem-blue);">碳氢键</ce>可与之部分重叠，$σ$ 电子向缺电子的碳原子离域，使碳正离子稳定。

  :::
  {
    "m": [
      {
        "a": [
          {"x": 100, "y": 70, "l": "C", "clr": "var(--chem-rust)", "c": 1, "i": null, "p": null},
          {"x": 50, "y": 70, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 32, "y": 99, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 16, "y": 70, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 32, "y": 41, "l": "H", "clr": "var(--chem-blue)"}
        ],
        "b": [
          {"b": 0, "e": 1},
          {"b": 1, "e": 2, "clr": "var(--chem-blue)"},
          {"b": 1, "e": 3, "clr": "var(--chem-blue)"},
          {"b": 1, "e": 4, "clr": "var(--chem-blue)"}
        ]
      }
    ]
  }
  :::

  这种 $σ$ 键参与的共轭称为**超共轭效应**。上述情形为 $σ$-$p$ 超共轭。

  以异丙基正离子和叔丁基正离子为例：

  :::
  {
    "m": [
      {
        "a": [
          {"x": 90, "y": 70, "l": "C", "clr": "var(--chem-rust)", "c": 1, "i": null, "p": null},
          {"x": 40, "y": 70, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 22, "y": 99, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 6, "y": 70, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 22, "y": 41, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 140, "y": 70, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 158, "y": 41, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 174, "y": 70, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 158, "y": 99, "l": "H", "clr": "var(--chem-blue)"}
        ],
        "b": [
          {"b": 0, "e": 1},
          {"b": 1, "e": 2, "clr": "var(--chem-blue)"},
          {"b": 1, "e": 3, "clr": "var(--chem-blue)"},
          {"b": 1, "e": 4, "clr": "var(--chem-blue)"},
          {"b": 0, "e": 5},
          {"b": 5, "e": 6, "clr": "var(--chem-blue)"},
          {"b": 5, "e": 7, "clr": "var(--chem-blue)"},
          {"b": 5, "e": 8, "clr": "var(--chem-blue)"}
        ]
      },
      {
        "a": [
          {"x": 325, "y": 70, "l": "C", "clr": "var(--chem-rust)", "c": 1, "i": null, "p": null},
          {"x": 275, "y": 70, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 257, "y": 99, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 241, "y": 70, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 257, "y": 41, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 375, "y": 70, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 393, "y": 41, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 409, "y": 70, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 393, "y": 99, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 325, "y": 20, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 296, "y": 2, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 325, "y": -14, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 354, "y": 2, "l": "H", "clr": "var(--chem-blue)"}
        ],
        "b": [
          {"b": 0, "e": 1},
          {"b": 1, "e": 2, "clr": "var(--chem-blue)"},
          {"b": 1, "e": 3, "clr": "var(--chem-blue)"},
          {"b": 1, "e": 4, "clr": "var(--chem-blue)"},
          {"b": 0, "e": 5},
          {"b": 5, "e": 6, "clr": "var(--chem-blue)"},
          {"b": 5, "e": 7, "clr": "var(--chem-blue)"},
          {"b": 5, "e": 8, "clr": "var(--chem-blue)"},
          {"b": 0, "e": 9},
          {"b": 9, "e": 10, "clr": "var(--chem-blue)"},
          {"b": 9, "e": 11, "clr": "var(--chem-blue)"},
          {"b": 9, "e": 12, "clr": "var(--chem-blue)"}
        ]
      }
    ]
  }
  :::

  与<ce style="color: var(--chem-rust);">正碳</ce>直接相连的甲基分别有两个和三个，可参与超共轭的<ce style="color: var(--chem-blue);">碳氢键</ce>分别有六根和九根。相比之下，乙基正离子仅有三根，甲基正离子则没有。由此可以解释[简单烷基碳正离子稳定性](/learn/carbanion-carbocation-stability#alkyl)为三级 $>$ 二级 $>$ 一级 $>$ 甲基正离子。

  将乙基正离子中空 $p$ 轨道换成含单电子的 $p$ 轨道，即得乙基自由基。此时仍存在 $σ$-$p$ 超共轭，故简单烷基自由基也具有类似的稳定性顺序。

  :::
  {
    "m": [
      {
        "a": [
          {"x": 100, "y": 70, "l": "C", "clr": "var(--chem-rust)", "i": null, "p": null, "r": 1},
          {"x": 50, "y": 70, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 32, "y": 99, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 16, "y": 70, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 32, "y": 41, "l": "H", "clr": "var(--chem-blue)"}
        ],
        "b": [
          {"b": 0, "e": 1},
          {"b": 1, "e": 2, "clr": "var(--chem-blue)"},
          {"b": 1, "e": 3, "clr": "var(--chem-blue)"},
          {"b": 1, "e": 4, "clr": "var(--chem-blue)"}
        ]
      },
      {
        "a": [
          {"x": 210, "y": 70, "l": "C", "clr": "var(--chem-blue)"},
          {"x": 260, "y": 70, "l": "C", "clr": "var(--chem-rust)"},
          {"x": 306, "y": 44, "l": "C", "clr": "var(--chem-rust)"},
          {"x": 170, "y": 70, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 210, "y": 25, "l": "H", "clr": "var(--chem-blue)"},
          {"x": 210, "y": 115, "l": "H", "clr": "var(--chem-blue)"}
        ],
        "b": [
          {"b": 0, "e": 1},
          {"b": 1, "e": 2, "o": 2, "clr": "var(--chem-rust)"},
          {"b": 0, "e": 3, "clr": "var(--chem-blue)"},
          {"b": 0, "e": 4, "clr": "var(--chem-blue)"},
          {"b": 0, "e": 5, "clr": "var(--chem-blue)"}
        ]
      }
    ]
  }
  :::

  丙烯中，<ce style="color: var(--chem-blue);">甲基的碳氢键</ce>与<ce style="color: var(--chem-rust);">碳碳双键</ce>间的作用称为 **$σ$-$π$ 超共轭**。双键上烷基取代数增多通常有利于烯烃稳定，详见[「扎伊采夫规则」](/learn/zaitsev-rule)。

  ||| one B
  Q
  下列碳正离子中，可直接与空 $p$ 轨道发生超共轭的碳氢键有几根？

  :::
  {
    "m": [
      {
        "a": [
          {"x": 0, "y": 80, "l": "C"},
          {"x": 46, "y": 54, "l": "C"},
          {"x": 92, "y": 80, "l": "C", "clr": "var(--chem-rust)", "c": 1},
          {"x": 138, "y": 54, "l": "C"}
        ],
        "b": [
          {"b": 0, "e": 1},
          {"b": 1, "e": 2},
          {"b": 2, "e": 3}
        ]
      }
    ]
  }
  :::
  Sol
  与正碳相连的亚甲基、甲基分别有两根、三根碳氢键。最左端甲基与正碳间隔一个亚甲基。
  A
  $4$
  B
  $5$
  C
  $8$
  |||

  ||| one A
  Q
  下列自由基中，可直接与单电子轨道发生超共轭的碳氢键最多的是：
  Sol
  三者分别有 $9$、$6$、$2$ 根相邻碳原子上的碳氢键。自由基中心本身的碳氢键不计。
  A
  $(\\text{CH}_3)_3\\text{C}\\cdot$
  B
  $(\\text{CH}_3)_2\\text{CH}\\cdot$
  C
  $\\text{CH}_3\\text{CH}_2\\text{CH}_2\\cdot$
  |||

  ||| one B
  Q
  下列两种烯烃完全加氢均得到正丁烷。每摩尔烯烃加氢放热较多的是：
  Sol
  反式 $2$-丁烯中双键与两个甲基相连，超共轭作用较强，能量较低。产物相同，故能量较高的 $1$-丁烯加氢放热较多。
  A
  反式 $2$-丁烯
  B
  $1$-丁烯
  |||
  `
