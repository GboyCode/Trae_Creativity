export type ImageSize =
  | 'square_hd'
  | 'square'
  | 'portrait_4_3'
  | 'portrait_16_9'
  | 'landscape_4_3'
  | 'landscape_16_9'

export type Region = {
  id: string
  name: string
  intro: string
  style: string
  story: string
  tags: string[]
  heroImage: string
  craftIds: string[]
  recommendedTutorialId?: string
}

export type Craft = {
  id: string
  name: string
  regionId: string
  category: string
  difficulty: '入门' | '进阶' | '细作'
  summary: string
  history: string
  value: string
  audience: string
  materials: string[]
  tools: string[]
  productHighlights: string[]
  heroImage: string
  tutorialId?: string
}

export type TutorialStep = {
  title: string
  detail: string
  aiVisualPrompt: string
  tip: string
}

export type Tutorial = {
  id: string
  craftId: string
  title: string
  level: string
  duration: string
  audience: string
  intro: string
  materials: string[]
  tools: string[]
  steps: TutorialStep[]
  pitfalls: string[]
  resultImage: string
}

export type Topic = {
  id: string
  title: string
  description: string
  reason: string
  craftIds: string[]
}

const imageBase = 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image'

const createImageUrl = (prompt: string, imageSize: ImageSize) =>
  `${imageBase}?prompt=${encodeURIComponent(prompt)}&image_size=${imageSize}`

export const regions: Region[] = [
  {
    id: 'shandong',
    name: '山东',
    intro: '山东工艺带有厚重的北方气质，常见纸、面、草等生活材料，作品朴实却有很强的节庆感。',
    style: '质朴、热烈、节俗感强',
    story: '从乡村年节到民间庙会，山东手工艺常常和家庭、土地与团圆记忆绑定在一起。',
    tags: ['年节气息', '纸艺', '生活材料'],
    heroImage: createImageUrl('Shandong traditional folk handicrafts collage, paper cutting, dough figurine, straw weaving, warm ivory paper background, museum editorial style', 'landscape_16_9'),
    craftIds: ['shandong-jianzhi', 'shandong-miansu', 'shandong-caobian'],
  },
  {
    id: 'henan',
    name: '河南',
    intro: '河南工艺延续中原文化的沉稳与烟火气，泥土、木版和布料都能化成讲故事的器物。',
    style: '中原底蕴、朴拙有力、故事性强',
    story: '在河南，很多工艺不仅是物件制作，更是民间神话、祈福观念和地方戏曲的视觉延伸。',
    tags: ['中原文化', '民俗图像', '木版技艺'],
    heroImage: createImageUrl('Henan folk craft exhibition, clay sculpture, new year woodblock print, textile craft, deep red and indigo tones, curated museum wall', 'landscape_16_9'),
    craftIds: ['henan-nisu', 'henan-mubannianhua', 'henan-buyi'],
  },
  {
    id: 'jiangsu',
    name: '江苏',
    intro: '江苏工艺细腻精巧，常见刺绣、灯彩、木雕等门类，整体气质雅致、讲究工法与审美。',
    style: '精雅、细密、文人气质',
    story: '江南地区工艺与园林、戏曲和士人审美关系紧密，既适合观赏，也适合细读工序。',
    tags: ['江南美学', '细作工艺', '文雅'],
    heroImage: createImageUrl('Jiangsu traditional craftsmanship, Su embroidery, lantern making, wood carving, elegant jade and vermilion palette, refined exhibition poster', 'landscape_16_9'),
    craftIds: ['jiangsu-suxiu', 'jiangsu-dengcai', 'jiangsu-mudiao'],
    recommendedTutorialId: 'jiangsu-suxiu-rumen',
  },
  {
    id: 'zhejiang',
    name: '浙江',
    intro: '浙江工艺兼具山水气和日用气，竹编、蓝印花布、木雕都呈现出清爽又实用的江南风格。',
    style: '清朗、灵巧、器物感强',
    story: '浙江很多工艺来自日常生活所需，但在时间沉淀中发展出极高的形式美和地方辨识度。',
    tags: ['竹木工艺', '布艺', '山水生活'],
    heroImage: createImageUrl('Zhejiang artisan crafts, bamboo weaving, blue calico, wood carving, calm teal and beige palette, handcrafted texture, premium travel magazine style', 'landscape_16_9'),
    craftIds: ['zhejiang-zhubian', 'zhejiang-lanyinhuabu', 'zhejiang-mudiao'],
  },
  {
    id: 'sichuan',
    name: '四川',
    intro: '四川工艺色彩明快、生活气十足，蜀绣的精致与糖画的烟火感并存，特别适合做比赛 demo。',
    style: '鲜活、热烈、观赏性强',
    story: '四川工艺常常把“看得见的热闹”与“做得出的细功”结合起来，既好看又有可讲述性。',
    tags: ['烟火气', '色彩浓烈', '表演性'],
    heroImage: createImageUrl('Sichuan heritage craft showcase, Shu embroidery, bamboo weaving, sugar painting, vivid amber and crimson colors, lively cultural exhibition', 'landscape_16_9'),
    craftIds: ['sichuan-shuxiu', 'sichuan-zhubian', 'sichuan-tanghua'],
    recommendedTutorialId: 'sichuan-zhubian-rumen',
  },
  {
    id: 'yunnan',
    name: '云南',
    intro: '云南工艺具有强烈的民族纹样和自然色感，扎染、刺绣、银饰都非常适合视觉化展示与教程拆解。',
    style: '自然、民族感强、色彩鲜明',
    story: '云南工艺常与植物染料、山地纹样和节庆装饰相连，天然就具备叙事感和视觉吸引力。',
    tags: ['植物染', '民族纹样', '银饰文化'],
    heroImage: createImageUrl('Yunnan traditional craft gallery, tie dye fabric, ethnic embroidery, silver ornaments, indigo white cloth, rich texture, contemporary museum display', 'landscape_16_9'),
    craftIds: ['yunnan-zharan', 'yunnan-cixiu', 'yunnan-yinshi'],
    recommendedTutorialId: 'yunnan-zharan-rumen',
  },
]

export const crafts: Craft[] = [
  {
    id: 'shandong-jianzhi',
    name: '山东剪纸',
    regionId: 'shandong',
    category: '纸艺',
    difficulty: '入门',
    summary: '用折叠与镂空把喜庆图案剪出来，常见于窗花与节庆装饰。',
    history: '山东剪纸与农耕节俗结合紧密，纹样多来自花鸟、吉语和家庭祝福。',
    value: '它能快速传达民间审美，也很适合做入门型动手体验。',
    audience: '适合喜欢节庆装饰、亲子手作和图案创作的新手用户。',
    materials: ['红纸', '描图纸'],
    tools: ['剪刀', '刻刀', '垫板'],
    productHighlights: ['对称花纹', '节庆感强', '成品上手快'],
    heroImage: createImageUrl('Chinese red paper cutting artwork on window, floral symmetry, folk craft photography, warm sunlight, handcrafted detail', 'portrait_4_3'),
  },
  {
    id: 'shandong-miansu',
    name: '山东面塑',
    regionId: 'shandong',
    category: '塑作',
    difficulty: '进阶',
    summary: '以面团塑形捏出人物、花鸟和吉祥造型，颜色鲜艳，观赏性强。',
    history: '面塑原本常见于节庆和祭祀场景，后来发展出更成熟的人物与动物题材。',
    value: '它把家庭饮食材料转成可展示的民间艺术，生活感很强。',
    audience: '适合喜欢捏塑、想练习立体造型的体验者。',
    materials: ['面团', '食用色粉'],
    tools: ['塑形刀', '细针', '小刷子'],
    productHighlights: ['色彩热闹', '立体造型', '适合节庆展示'],
    heroImage: createImageUrl('Traditional Chinese dough figurine, colorful folk art sculpture, rustic tabletop, close-up craftsmanship, museum catalog style', 'portrait_4_3'),
  },
  {
    id: 'shandong-caobian',
    name: '山东草编',
    regionId: 'shandong',
    category: '编织',
    difficulty: '入门',
    summary: '以麦秆、蒲草等自然材料编出篮筐、席垫和装饰物，实用感强。',
    history: '山东草编与乡村日常生活密切相关，兼具收纳功能和自然纹理美。',
    value: '材料熟悉、逻辑清晰，适合做“老物件从生活里来”的展示。',
    audience: '适合喜欢自然材料、慢节奏手作和居家器物的人。',
    materials: ['蒲草', '麦秆'],
    tools: ['喷壶', '细绳', '压条夹'],
    productHighlights: ['天然纹理', '生活器物感', '可做收纳'],
    heroImage: createImageUrl('Handwoven straw basket and mat, natural fiber craft, earthy tones, clean studio photography, tactile texture', 'portrait_4_3'),
  },
  {
    id: 'henan-nisu',
    name: '河南泥塑',
    regionId: 'henan',
    category: '塑作',
    difficulty: '入门',
    summary: '以泥土塑造民间人物和动物形象，线条浑厚，表情生动。',
    history: '河南泥塑常和庙会、戏曲人物以及民俗信仰相连，极具中原气质。',
    value: '泥塑适合把地方故事直接转成视觉符号，讲解性很强。',
    audience: '适合对民俗人物和基础塑形感兴趣的初学者。',
    materials: ['细泥', '颜料'],
    tools: ['刮刀', '木片', '海绵'],
    productHighlights: ['人物表情强', '色块鲜明', '故事感强'],
    heroImage: createImageUrl('Henan folk clay sculpture, handmade figurine with expressive face, traditional colors, artisan desk, documentary photo', 'portrait_4_3'),
  },
  {
    id: 'henan-mubannianhua',
    name: '河南木版年画',
    regionId: 'henan',
    category: '版画',
    difficulty: '进阶',
    summary: '通过刻版与套印完成年画图案，画面饱满，寓意鲜明。',
    history: '木版年画是民间图像传播的重要形式，也常见于新年祈福场景。',
    value: '它兼顾图像设计与工艺流程，很适合展示传统视觉系统。',
    audience: '适合喜欢图案、印刷与传统年俗题材的人。',
    materials: ['宣纸', '版材', '矿物颜料'],
    tools: ['刻刀', '滚筒', '刷子'],
    productHighlights: ['图像层次丰富', '年俗文化强', '版印过程好展示'],
    heroImage: createImageUrl('Chinese woodblock new year print process, carved block and colorful print, folk art workshop, high detail', 'portrait_4_3'),
  },
  {
    id: 'henan-buyi',
    name: '河南布艺',
    regionId: 'henan',
    category: '布艺',
    difficulty: '入门',
    summary: '把布料通过缝、贴、填充做成香包、摆件和节俗饰品。',
    history: '河南布艺往往和祈福、驱邪和孩童佩饰有关，颜色明快。',
    value: '布艺上手门槛低，特别适合做可亲近的入门项目。',
    audience: '适合想做小件手作、喜欢布料肌理和生活装饰的人。',
    materials: ['棉布', '棉线', '填充棉'],
    tools: ['针', '剪刀', '尺子'],
    productHighlights: ['软性材质', '小件易完成', '节庆故事感'],
    heroImage: createImageUrl('Traditional Chinese cloth craft sachet, embroidered fabric ornament, colorful textile details, warm handmade atmosphere', 'portrait_4_3'),
  },
  {
    id: 'jiangsu-suxiu',
    name: '江苏苏绣',
    regionId: 'jiangsu',
    category: '刺绣',
    difficulty: '细作',
    summary: '以细密针法在丝绸上绣出花鸟山水，层次柔和，质感高级。',
    history: '苏绣是江南代表性工艺之一，因针法细密、设色讲究而闻名。',
    value: '它能很好体现“看懂工艺”和“慢工细作”的价值。',
    audience: '适合审美细腻、愿意慢慢学习针法的入门者。',
    materials: ['丝绸绣布', '绣线'],
    tools: ['绣绷', '绣针', '描样纸'],
    productHighlights: ['针法精细', '色阶柔和', '成品观赏度高'],
    heroImage: createImageUrl('Su embroidery on silk, delicate flowers and birds, premium textile craft, soft natural light, elegant close-up', 'portrait_4_3'),
    tutorialId: 'jiangsu-suxiu-rumen',
  },
  {
    id: 'jiangsu-dengcai',
    name: '江苏灯彩',
    regionId: 'jiangsu',
    category: '纸艺',
    difficulty: '进阶',
    summary: '以竹骨、纸面和装饰纹样制作灯彩，适合节庆与空间陈设。',
    history: '江南灯彩兼具观赏与节日氛围功能，造型常见花灯与吉祥主题。',
    value: '灯彩适合做空间感展示，能够强化网页的节庆视觉。',
    audience: '适合喜欢立体结构和空间装饰的人。',
    materials: ['彩纸', '竹篾', '胶水'],
    tools: ['剪刀', '细绳', '小夹子'],
    productHighlights: ['立体结构', '节庆氛围', '空间装饰性强'],
    heroImage: createImageUrl('Traditional Chinese lantern craft, bamboo frame and colored paper, warm glowing light, handcrafted festive scene', 'portrait_4_3'),
  },
  {
    id: 'jiangsu-mudiao',
    name: '江苏木雕',
    regionId: 'jiangsu',
    category: '雕刻',
    difficulty: '进阶',
    summary: '在木材上雕出花叶、山水与器物纹饰，造型讲究层次和留白。',
    history: '江苏木雕与园林家具、案头摆件和建筑装饰关系密切。',
    value: '它能体现江南工艺的秩序感和材质美。',
    audience: '适合对立体造型与木材纹理感兴趣的人。',
    materials: ['椴木', '蜡油'],
    tools: ['木雕刀', '砂纸', '夹具'],
    productHighlights: ['木纹自然', '层次清楚', '文雅陈设感'],
    heroImage: createImageUrl('Jiangsu wood carving panel, floral carving in natural wood, artisan workbench, elegant museum quality photo', 'portrait_4_3'),
  },
  {
    id: 'zhejiang-zhubian',
    name: '浙江竹编',
    regionId: 'zhejiang',
    category: '编织',
    difficulty: '入门',
    summary: '用竹篾交错编成篮器和日用器皿，轻巧耐看，结构感清楚。',
    history: '浙江竹编长期服务于日常生活，后来发展出更讲究纹样与造型的工艺品。',
    value: '竹编很适合展示“材料 -> 结构 -> 成品”的清晰逻辑。',
    audience: '适合想体验天然材料和编织规律的新手。',
    materials: ['竹篾', '棉绳'],
    tools: ['修竹刀', '喷壶', '夹子'],
    productHighlights: ['结构清楚', '材料天然', '器物感强'],
    heroImage: createImageUrl('Zhejiang bamboo weaving basket, clean geometric weave, natural light, minimal artisan product photography', 'portrait_4_3'),
  },
  {
    id: 'zhejiang-lanyinhuabu',
    name: '浙江蓝印花布',
    regionId: 'zhejiang',
    category: '染织',
    difficulty: '进阶',
    summary: '以蓝白对比和传统纹样形成鲜明识别度，是很有代表性的布艺门类。',
    history: '蓝印花布依赖制版、防染和染色工序，兼具生活实用与图案美感。',
    value: '它特别适合在网页里呈现纹样与色彩节奏。',
    audience: '适合喜欢布料纹样和传统色彩的人。',
    materials: ['棉布', '防染浆', '染液'],
    tools: ['印版', '刷子', '晾布夹'],
    productHighlights: ['蓝白对比鲜明', '纹样漂亮', '平面视觉强'],
    heroImage: createImageUrl('Blue calico fabric with traditional Chinese patterns, indigo and white textile, hanging cloth in workshop, elegant editorial photo', 'portrait_4_3'),
  },
  {
    id: 'zhejiang-mudiao',
    name: '浙江木雕',
    regionId: 'zhejiang',
    category: '雕刻',
    difficulty: '细作',
    summary: '以深浅浮雕表现戏曲故事、花卉和建筑装饰，层层推进，华丽细密。',
    history: '浙江木雕常见于传统建筑和室内陈设，题材丰富，装饰感强。',
    value: '能很好展示地方工艺的叙事性和工匠技术。',
    audience: '适合喜欢雕刻细节和传统装饰题材的用户。',
    materials: ['樟木', '保护蜡'],
    tools: ['平刀', '圆刀', '细砂纸'],
    productHighlights: ['层次华丽', '题材丰富', '装饰性强'],
    heroImage: createImageUrl('Intricate Chinese wood carving from Zhejiang, layered relief, traditional architecture motif, dramatic side lighting', 'portrait_4_3'),
  },
  {
    id: 'sichuan-shuxiu',
    name: '四川蜀绣',
    regionId: 'sichuan',
    category: '刺绣',
    difficulty: '细作',
    summary: '针法细密但色彩更浓烈，常见花鸟与吉祥纹样，画面活泼。',
    history: '蜀绣是四川代表工艺之一，强调色彩层次与图案表现力。',
    value: '它能让用户一眼感受到传统刺绣的视觉张力。',
    audience: '适合喜欢高饱和刺绣和图案表现的人。',
    materials: ['绣布', '丝线'],
    tools: ['绣针', '绣绷', '描线笔'],
    productHighlights: ['色彩浓烈', '图案生动', '视觉辨识度高'],
    heroImage: createImageUrl('Shu embroidery with vibrant floral patterns, colorful silk thread, rich artisan textile close-up, dramatic yet elegant', 'portrait_4_3'),
  },
  {
    id: 'sichuan-zhubian',
    name: '四川竹编',
    regionId: 'sichuan',
    category: '编织',
    difficulty: '入门',
    summary: '通过柔韧竹篾编出盘、篮、杯垫等器物，线条流畅，很适合做教程演示。',
    history: '四川竹编既有日用器物传统，也发展出细密轻薄的工艺展示路线。',
    value: '编织步骤清晰，最适合做“跟着做”的比赛 demo 教程。',
    audience: '适合零基础用户与喜欢有成就感小作品的人。',
    materials: ['竹篾', '棉线'],
    tools: ['剪刀', '喷壶', '压条夹'],
    productHighlights: ['步骤清晰', '成品实用', '教程友好'],
    heroImage: createImageUrl('Sichuan bamboo weaving coaster and basket, flexible bamboo strips, warm handcrafted table scene, tutorial friendly product shot', 'portrait_4_3'),
    tutorialId: 'sichuan-zhubian-rumen',
  },
  {
    id: 'sichuan-tanghua',
    name: '四川糖画',
    regionId: 'sichuan',
    category: '糖艺',
    difficulty: '进阶',
    summary: '以熬好的糖液在案板上快速勾画出动物与花纹，表演性和观赏性都很强。',
    history: '糖画常出现在集市和庙会，是极具四川烟火感的民间艺能。',
    value: '即使不做完整教程，也非常适合做页面亮点内容。',
    audience: '适合喜欢街头手艺和高观赏性工艺的用户。',
    materials: ['麦芽糖', '白砂糖'],
    tools: ['小勺', '保温锅', '石板'],
    productHighlights: ['表演性强', '轮廓漂亮', '地方记忆鲜明'],
    heroImage: createImageUrl('Chinese sugar painting in progress, amber sugar lines forming animal shape, festival street craft, cinematic close-up', 'portrait_4_3'),
  },
  {
    id: 'yunnan-zharan',
    name: '云南扎染',
    regionId: 'yunnan',
    category: '染织',
    difficulty: '入门',
    summary: '通过扎结、防染和植物色染制作蓝白纹样布料，是最适合深做教程的工艺之一。',
    history: '云南扎染和大理白族文化联系紧密，天然材料与纹样变化都很有辨识度。',
    value: '从材料准备到展开成品都有很强的惊喜感，适合比赛演示。',
    audience: '适合零基础用户、喜欢布艺和色彩变化的人。',
    materials: ['白棉布', '染液', '固定线'],
    tools: ['木夹', '手套', '水盆'],
    productHighlights: ['蓝白反差强', '过程有惊喜', '最适合教程展示'],
    heroImage: createImageUrl('Yunnan tie dye fabric being folded and dyed, indigo white textile, natural craft studio, rich tactile detail', 'portrait_4_3'),
    tutorialId: 'yunnan-zharan-rumen',
  },
  {
    id: 'yunnan-cixiu',
    name: '云南刺绣',
    regionId: 'yunnan',
    category: '刺绣',
    difficulty: '进阶',
    summary: '以民族纹样和高对比配色表现服饰与配件，图案辨识度很高。',
    history: '云南多民族刺绣常见于服饰、头巾和包袋，是生活与身份的视觉表达。',
    value: '它很适合做“地方特色最强”的工艺介绍。',
    audience: '适合喜欢民族纹样与服饰细节的用户。',
    materials: ['棉麻布', '彩色绣线'],
    tools: ['绣针', '描样纸', '绣绷'],
    productHighlights: ['纹样鲜明', '民族特色强', '色彩冲击力高'],
    heroImage: createImageUrl('Yunnan ethnic embroidery on dark fabric, vibrant geometric patterns, textile close-up, rich handcrafted detail', 'portrait_4_3'),
  },
  {
    id: 'yunnan-yinshi',
    name: '云南银饰工艺',
    regionId: 'yunnan',
    category: '金工',
    difficulty: '细作',
    summary: '通过锻打、錾刻与组合形成银饰件，细节华丽，文化身份感强。',
    history: '银饰在云南多民族文化里不仅是装饰，也承载礼仪与祝福意义。',
    value: '它能拉高页面层次，体现工艺的材质与礼仪属性。',
    audience: '适合喜欢金属工艺和传统服饰文化的人。',
    materials: ['银片', '银丝'],
    tools: ['小锤', '錾刻笔', '抛光布'],
    productHighlights: ['金属质感强', '礼仪属性鲜明', '展示面高级'],
    heroImage: createImageUrl('Traditional Yunnan silver jewelry craftsmanship, engraved silver ornaments, dramatic premium product photography, cultural detail', 'portrait_4_3'),
  },
]

export const tutorials: Tutorial[] = [
  {
    id: 'yunnan-zharan-rumen',
    craftId: 'yunnan-zharan',
    title: '云南扎染入门：做一块蓝白纹样手帕',
    level: '新手友好',
    duration: '约 90 分钟',
    audience: '第一次接触染织工艺的入门用户',
    intro: '把复杂的扎染过程拆成可跟做的 5 步，让用户清楚看到“扎结方式如何决定最终纹样”。',
    materials: ['白棉布手帕 1 块', '植物蓝染液 1 份', '棉线若干', '清水'],
    tools: ['橡胶手套', '夹子', '水盆', '晾晒夹'],
    steps: [
      {
        title: '清洗并打湿布料',
        detail: '先把棉布简单清洗，去掉表面浆料，再稍微打湿，后续更容易吃色。',
        aiVisualPrompt: 'Top view of hands rinsing a white cotton handkerchief in a ceramic basin before tie dye, soft natural light, indigo craft studio',
        tip: '布料不要拧得太干，保持微湿更容易操作。',
      },
      {
        title: '折叠并确定纹样中心',
        detail: '把手帕对折再对折，用手捏出想要形成花心的位置，准备做放射状纹样。',
        aiVisualPrompt: 'Folded cotton cloth prepared for tie dye, marked center point, artisan hands arranging fabric, neat editorial tutorial style',
        tip: '想要图案更集中，就把中心点捏得更紧一些。',
      },
      {
        title: '用棉线扎紧关键位置',
        detail: '围绕中心点缠绕棉线，多绕几圈并打结，让被扎住的位置形成留白纹样。',
        aiVisualPrompt: 'Close-up of artisan tying cotton strings around folded fabric for tie dye resist pattern, crisp detail, tutorial macro photo',
        tip: '扎得越紧，留白会越明显；松了会让花纹边界变软。',
      },
      {
        title: '浸入染液并静置上色',
        detail: '把扎好的布料缓慢浸入染液中，让未被保护的区域均匀吸收蓝色。',
        aiVisualPrompt: 'Indigo dye bath with tied fabric being immersed, rich blue liquid, handcrafted textile process, cinematic still life',
        tip: '不要来回用力搅动，避免扎结松开。',
      },
      {
        title: '拆线展开并晾干',
        detail: '取出布料后简单冲洗，再剪开棉线展开，最后悬挂晾干，就能看到完整纹样。',
        aiVisualPrompt: 'Tie dye cloth being unfolded to reveal blue and white pattern, emotional reveal moment, handcrafted fabric photography',
        tip: '展开前先确认颜色基本稳定，避免手上沾色过多。',
      },
    ],
    pitfalls: ['染前不清洗会导致上色不均', '扎线太松会让留白边界不明显', '展开时过早用力拉扯会让布面起皱'],
    resultImage: createImageUrl('Finished Yunnan indigo tie dye handkerchief with white floral pattern, hanging to dry, elegant craft showcase', 'landscape_4_3'),
  },
  {
    id: 'sichuan-zhubian-rumen',
    craftId: 'sichuan-zhubian',
    title: '四川竹编入门：编一个小杯垫',
    level: '新手友好',
    duration: '约 60 分钟',
    audience: '想快速完成一个小型编织成品的零基础用户',
    intro: '从 0 开始理解经纬交错的基本逻辑，用最简单的杯垫练习竹编节奏。',
    materials: ['竹篾 12 根', '棉线 1 小卷'],
    tools: ['喷壶', '小夹子', '剪刀'],
    steps: [
      {
        title: '喷湿竹篾',
        detail: '先用喷壶把竹篾喷湿，让它更柔韧，降低弯折时开裂的概率。',
        aiVisualPrompt: 'Moist bamboo strips on a wooden table, hands spraying water before weaving, calm craft tutorial scene',
        tip: '只要表面略湿即可，不要泡到太软。',
      },
      {
        title: '摆出基础井字骨架',
        detail: '先横放 6 根，再把另外 6 根竖向穿插，形成最基础的经纬结构。',
        aiVisualPrompt: 'Bamboo weaving base grid arranged on table, top-down view, clear geometric pattern, tutorial photography',
        tip: '中间位置尽量对齐，成品会更规整。',
      },
      {
        title: '从中心向外压紧',
        detail: '每完成一圈交错，就用手把竹篾往中心轻推，让缝隙更均匀。',
        aiVisualPrompt: 'Hands tightening bamboo weave from the center outward, close-up artisan process, precise texture',
        tip: '不要一次推太多，慢慢调能保持圆整。',
      },
      {
        title: '整理外圈并固定',
        detail: '当尺寸接近杯垫大小时，收整边缘，用棉线做临时固定。',
        aiVisualPrompt: 'Bamboo coaster edge being tied with thin cotton string, warm handcrafted tabletop, detailed step photo',
        tip: '外圈尽量保持同一方向，边缘会更干净。',
      },
      {
        title: '修整多余竹篾',
        detail: '最后剪掉过长部分，再做一次整体压平，一个简洁的小杯垫就完成了。',
        aiVisualPrompt: 'Finished bamboo woven coaster on tea table, minimal natural lifestyle photo, Sichuan craft aesthetic',
        tip: '收尾时预留少量长度，避免剪得过短导致松散。',
      },
    ],
    pitfalls: ['竹篾太干容易断裂', '骨架不对齐会导致整体歪斜', '收边剪太短会让结构散开'],
    resultImage: createImageUrl('Finished Sichuan bamboo woven coaster beside ceramic tea cup, elegant natural product photography', 'landscape_4_3'),
  },
  {
    id: 'jiangsu-suxiu-rumen',
    craftId: 'jiangsu-suxiu',
    title: '江苏苏绣入门：绣一枚花枝书签',
    level: '耐心型新手',
    duration: '约 120 分钟',
    audience: '想体验细密针法与色阶过渡的入门用户',
    intro: '通过一个小尺寸书签练习苏绣常见的平针与色线过渡，理解“细作”为什么迷人。',
    materials: ['绣布 1 块', '浅深两组绣线', '书签底卡 1 张'],
    tools: ['绣绷', '绣针', '剪刀', '水消笔'],
    steps: [
      {
        title: '描出简化花枝轮廓',
        detail: '先在绣布上画出小型花枝轮廓，只保留主枝、叶片和花心位置。',
        aiVisualPrompt: 'Simple floral branch outline drawn on embroidery fabric inside hoop, refined craft setup, soft daylight',
        tip: '图案越简洁，越适合第一次练习针脚整齐度。',
      },
      {
        title: '固定绣布并分线',
        detail: '把绣布固定到绣绷上，再把绣线分成较细股数，方便做更柔和的过渡。',
        aiVisualPrompt: 'Embroidery hoop with fabric being tightened, silk threads sorted by shades, elegant Jiangnan craft scene',
        tip: '线股不要太粗，否则针脚会显得笨重。',
      },
      {
        title: '从叶片开始练平针',
        detail: '先绣叶片，用同方向平针排出表面纹理，熟悉针脚长短节奏。',
        aiVisualPrompt: 'Close-up of green leaf embroidery stitches on silk fabric, ultra detailed thread texture, tutorial macro',
        tip: '每针方向尽量一致，视觉会更平整。',
      },
      {
        title: '给花瓣做浅深过渡',
        detail: '花瓣使用浅深两组线交替，让颜色从中心向外自然展开。',
        aiVisualPrompt: 'Pink flower embroidery with gradient silk threads, delicate Su embroidery process, luxurious close-up',
        tip: '过渡区域交替穿插，不要一刀切换颜色。',
      },
      {
        title: '装裱成书签',
        detail: '完成刺绣后裁出书签尺寸，背面做简易整理，再贴合到底卡上。',
        aiVisualPrompt: 'Finished embroidered floral bookmark mounted on card, elegant reading accessory, premium craft product shot',
        tip: '装裱前先把线头固定干净，成品会更利落。',
      },
    ],
    pitfalls: ['线股太粗会让针脚不够细密', '绣绷不紧容易导致布面起皱', '颜色过渡如果断层太明显会失去苏绣的柔和感'],
    resultImage: createImageUrl('Finished Su embroidery floral bookmark on cream paper, elegant handcrafted stationery product shot', 'landscape_4_3'),
  },
]

export const topics: Topic[] = [
  {
    id: 'beginner-friendly',
    title: '新手入门最友好的传统手工艺',
    description: '从材料简单、步骤清晰、成品成就感强的角度，挑出最适合第一次上手的工艺。',
    reason: '适合比赛现场快速解释“为什么这个网站不只是看，还能跟着学”。',
    craftIds: ['yunnan-zharan', 'sichuan-zhubian', 'shandong-jianzhi', 'henan-buyi'],
  },
  {
    id: 'regional-icons',
    title: '最具地方特色的 6 门手工艺',
    description: '每个地区挑一门辨识度最高的工艺，帮助用户快速记住地方风格。',
    reason: '强化地域认知，提升首页和专题页的展示层次。',
    craftIds: ['shandong-jianzhi', 'henan-mubannianhua', 'jiangsu-suxiu', 'zhejiang-lanyinhuabu', 'sichuan-tanghua', 'yunnan-zharan'],
  },
  {
    id: 'fiber-collection',
    title: '布艺、竹编、刺绣工艺合集',
    description: '按照材料与手法重新组织工艺，展示跨地区的工艺共性和差异。',
    reason: '让产品不只是按地区浏览，也能按工艺类型建立专题认知。',
    craftIds: ['jiangsu-suxiu', 'sichuan-shuxiu', 'yunnan-cixiu', 'zhejiang-zhubian', 'sichuan-zhubian', 'yunnan-zharan'],
  },
]

export const featuredCraftIds = ['yunnan-zharan', 'jiangsu-suxiu', 'sichuan-tanghua', 'henan-mubannianhua']
export const featuredTutorialIds = ['yunnan-zharan-rumen', 'sichuan-zhubian-rumen', 'jiangsu-suxiu-rumen']

export const getRegionById = (id: string) => regions.find((region) => region.id === id)
export const getCraftById = (id: string) => crafts.find((craft) => craft.id === id)
export const getTutorialById = (id: string) => tutorials.find((tutorial) => tutorial.id === id)
export const getCraftsByRegion = (regionId: string) => crafts.filter((craft) => craft.regionId === regionId)
export const getTutorialByCraftId = (craftId: string) => tutorials.find((tutorial) => tutorial.craftId === craftId)
