import { RADICAL_REACTIONS_TEXT } from './texts/radical-reactions'
import { SN1_SN2_E1_E2_TEXT } from './texts/sn1-sn2-e1-e2'
import { ACIDITY_BASICITY_TEXT } from './texts/acidity-basicity'
import { CARBANION_CARBOCATION_STABILITY_TEXT } from './texts/carbanion-carbocation-stability'
import { AROMATICITY_TEXT } from './texts/aromaticity'
import { BOND_ORDER_TEXT } from './texts/bond-order'
import { CHIRALITY_TEXT } from './texts/chirality'
import { CHAIR_CONFORMATION_TEXT } from './texts/chair-conformation'
import { HYPERCONJUGATION_TEXT } from './texts/hyperconjugation'
import { CONJUGATION_TEXT } from './texts/conjugation'
import { ZAITSEV_RULE_TEXT } from './texts/zaitsev-rule'
import { MARKOVNIKOV_RULE_TEXT } from './texts/markovnikov-rule'
import { GRIGNARD_REAGENT_TEXT } from './texts/grignard-reagent'
import { ACTIVATING_GROUP } from './texts/activating-group'
import { ALDOL_CONDENSATION_TEXT } from './texts/aldol-condensation'
import { CLAISEN_CONDENSATION_TEXT } from './texts/claisen-condensation'
import { DIRECTING_GROUP_TEXT } from './texts/directing-group'
import { ESTERIFICATION_TEXT } from './texts/esterification'
import { INDUCTIVE_EFFECT_TEXT } from './texts/inductive-effect'
import { LEWIS_THEORY } from './texts/lewis-theory'
import { RESONANCE_TEXT } from './texts/resonance'

export interface Post {
    slug: string
    title: string
    excerpt: string
    text: string
}

const POSTS_LEVEL_EXAM: Post[] = [
    {
        slug: 'resonance',
        title: '电子离域与共振理论',
        excerpt:
            '为什么苯环可以画成单双键交替的凯库勒式，也可以画成一个圈？其他分子结构是否也具有类似的性质？',
        text: RESONANCE_TEXT,
    },
    {
        slug: 'directing-group',
        title: '苯环取代基定位效应',
        excerpt: '用共振理论解释高中阶段常见取代基的定位效应。',
        text: DIRECTING_GROUP_TEXT,
    },
    {
        slug: 'inductive-effect',
        title: '诱导效应',
        excerpt: '除共轭效应外，诱导效应是显著驱动电子偏移的另一重要因素。',
        text: INDUCTIVE_EFFECT_TEXT,
    },
    {
        slug: 'activating-group',
        title: '苯环取代基活化、钝化效应',
        excerpt: '苯环取代基的诱导效应及共轭效应影响苯环电子云密度，进而改变苯环发生反应的活性。',
        text: ACTIVATING_GROUP,
    },
    {
        slug: 'lewis-theory',
        title: 'Arrhenius · Brønsted · Lewis 酸碱理论',
        excerpt:
            '如何定义酸碱？将酸碱的概念由电离氢离子、氢氧根离子的物质，扩展为电子对的供体与受体。',
        text: LEWIS_THEORY,
    },
    {
        slug: 'esterification',
        title: '酯化反应',
        excerpt: '浓硫酸不仅是促进平衡正移的吸水剂，还通过增强羧基亲电性而催化亲核取代。',
        text: ESTERIFICATION_TEXT,
    },
    {
        slug: 'aldol-condensation',
        title: '羟醛缩合',
        excerpt:
            '由于羰基的吸电子效应，$α\\text{-H}$ 的酸性显著增强，碱夺取它后形成的烯醇负离子能与另一分子醛或酮加成。',
        text: ALDOL_CONDENSATION_TEXT,
    },
    {
        slug: 'claisen-condensation',
        title: 'Claisen 缩合',
        excerpt:
            '与羟醛缩合类似。羧酸酯的 $α\\text{-H}$ 被强碱夺去后，先与另一羧酸酯发生亲核加成，再消去。',
        text: CLAISEN_CONDENSATION_TEXT,
    },
    {
        slug: 'grignard-reagent',
        title: '格氏试剂',
        excerpt:
            '格氏试剂 $\\text{RMgX}$ 中烃基带负电性，是强亲核试剂，可与醛、酮等羰基化合物发生加成反应。',
        text: GRIGNARD_REAGENT_TEXT,
    },
    {
        slug: 'markovnikov-rule',
        title: '马氏规则',
        excerpt: '不对称烯烃与卤化氢加成时，氢加在含氢较多的碳上，卤素加在含氢较少的碳上。',
        text: MARKOVNIKOV_RULE_TEXT,
    },
    {
        slug: 'zaitsev-rule',
        title: '扎伊采夫规则',
        excerpt: '卤代烃消除时，产物倾向于生成取代基较多、更稳定的烯烃。',
        text: ZAITSEV_RULE_TEXT,
    },
]

const POSTS_BEYOND_GAOKAO: Post[] = [
    {
        slug: 'conjugation',
        title: '共轭效应',
        excerpt:
            '$π$ 电子或孤对电子可以与相邻 $p$ 轨道或 $π$ 键平行重叠，离域到体系中，使体系能量降低。',
        text: CONJUGATION_TEXT,
    },
    {
        slug: 'hyperconjugation',
        title: '超共轭效应',
        excerpt:
            '$σ$ 键电子与相邻的空 $p$ 轨道、单电子 $p$ 轨道或 $π$ 键发生部分重叠，产生类似共轭效应的稳定效果。',
        text: HYPERCONJUGATION_TEXT,
    },
    {
        slug: 'chair-conformation',
        title: '环己烷优势构象',
        excerpt: '椅式构象中所有键处于交叉位，能量最低；大基团优先占据平伏键。',
        text: CHAIR_CONFORMATION_TEXT,
    },
    {
        slug: 'chirality',
        title: '手性',
        excerpt: '手性分子与其镜像不能重合，存在对映异构体，又称旋光异构体。',
        text: CHIRALITY_TEXT,
    },
    {
        slug: 'bond-order',
        title: '键级',
        excerpt: '键级反映两原子间共享电子对的数目，单键、双键、三键的键级分别为 1、2、3。',
        text: BOND_ORDER_TEXT,
    },
    {
        slug: 'aromaticity',
        title: '芳香性',
        excerpt:
            '满足 $4n+2$ 个 $π$ 电子且呈平面闭合共轭体系的环状分子，具有特殊稳定性，称芳香性。',
        text: AROMATICITY_TEXT,
    },
    {
        slug: 'carbanion-carbocation-stability',
        title: '碳正离子与碳负离子的稳定性',
        excerpt: '碳正离子与碳负离子的稳定性受取代基的诱导效应与共轭效应共同影响。',
        text: CARBANION_CARBOCATION_STABILITY_TEXT,
    },
    {
        slug: 'acidity-basicity',
        title: '酸碱性强弱的比较',
        excerpt: '诱导与共振效应、共轭碱/酸的稳定性是判断酸/碱性强弱的关键依据。',
        text: ACIDITY_BASICITY_TEXT,
    },
    {
        slug: 'sn1-sn2-e1-e2',
        title: 'SN1/SN2/E1/E2 反应机理',
        excerpt: '亲核取代与消除反应的四种机理，受底物结构、试剂与溶剂等因素影响。',
        text: SN1_SN2_E1_E2_TEXT,
    },
    {
        slug: 'radical-reactions',
        title: '自由基反应',
        excerpt: '自由基反应通过链引发、链增长、链终止三步进行，常见于烷烃卤代等反应。',
        text: RADICAL_REACTIONS_TEXT,
    },
]

export const posts: Post[] = [...POSTS_LEVEL_EXAM, ...POSTS_BEYOND_GAOKAO]

export interface PostSection {
    subtitle: string
    posts: Post[]
}

export const postSections: PostSection[] = [
    { subtitle: '等级考探微', posts: POSTS_LEVEL_EXAM },
    { subtitle: '走向强基', posts: POSTS_BEYOND_GAOKAO },
]
