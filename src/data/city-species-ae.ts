import type { Species } from '@/types/plant'

/**
 * 亚洲、欧洲、非洲主要城市的标志性物种数据
 * 由本地补充生成（Agent 协同）
 */
export const CITY_SPECIES_AE: Species[] = [
  // ===== 亚洲 =====
  // 北京
  {
    id: 'beijing-magpie', type: 'animal', animalClass: 'bird',
    name: '喜鹊', scientificName: 'Pica pica sericea',
    region: '北京·颐和园', continent: '亚洲',
    lat: 39.99, lng: 116.27, biome: 'temperate-forest', baseTemp: 13, color: '#1e293b',
    wikiTitle: 'Oriental_magpie',
    seasons: {
      spring: { state: 'breeding', temp: 15, precipitation: 90, note: '筑巢繁殖，市树市鸟' },
      summer: { state: 'active', temp: 27, precipitation: 180, note: '林间觅食' },
      autumn: { state: 'active', temp: 14, precipitation: 80, note: '储食越冬' },
      winter: { state: 'active', temp: -2, precipitation: 30, note: '雪中觅食' },
    },
    description: '北京市鸟，黑白羽长尾，适应力极强。中国传统文化中象征喜庆吉祥。',
  },
  {
    id: 'beijing-cypress', type: 'plant',
    name: '侧柏', scientificName: 'Platycladus orientalis',
    region: '北京·天坛', continent: '亚洲',
    lat: 39.88, lng: 116.41, biome: 'temperate-forest', baseTemp: 13, color: '#166534',
    wikiTitle: 'Platycladus_orientalis',
    seasons: {
      spring: { state: 'sprouting', temp: 15, precipitation: 90, note: '新梢生长' },
      summer: { state: 'evergreen', temp: 27, precipitation: 180, note: '常绿耐旱' },
      autumn: { state: 'evergreen', temp: 14, precipitation: 80, note: '球果成熟' },
      winter: { state: 'evergreen', temp: -2, precipitation: 30, note: '雪压常绿' },
    },
    description: '北京市树，天坛古柏群闻名。寿命可达数千年，耐旱抗寒。',
  },
  // 上海
  {
    id: 'shanghai-magnolia', type: 'plant',
    name: '白玉兰', scientificName: 'Magnolia denudata',
    region: '上海·人民广场', continent: '亚洲',
    lat: 31.23, lng: 121.47, biome: 'temperate-forest', baseTemp: 16, color: '#f8fafc',
    wikiTitle: 'Magnolia_denudata',
    seasons: {
      spring: { state: 'flowering', temp: 15, precipitation: 100, note: '早春满树白花' },
      summer: { state: 'evergreen', temp: 28, precipitation: 180, note: '绿叶茂盛' },
      autumn: { state: 'deciduous', temp: 18, precipitation: 80, note: '叶黄脱落' },
      winter: { state: 'dormant', temp: 5, precipitation: 40, note: '裸枝越冬' },
    },
    description: '上海市花，早春先花后叶，洁白如玉。中国栽培2500年。',
  },
  // 东京
  {
    id: 'tokyo-plum', type: 'plant',
    name: '梅花', scientificName: 'Prunus mume',
    region: '东京·汤岛天满宫', continent: '亚洲',
    lat: 35.70, lng: 139.75, biome: 'temperate-forest', baseTemp: 15, color: '#f9a8d4',
    wikiTitle: 'Prunus_mume',
    seasons: {
      spring: { state: 'flowering', temp: 8, precipitation: 60, note: '2月寒冬先开' },
      summer: { state: 'evergreen', temp: 27, precipitation: 180, note: '绿叶繁茂' },
      autumn: { state: 'fruiting', temp: 17, precipitation: 130, note: '梅果成熟' },
      winter: { state: 'flowering', temp: 5, precipitation: 50, note: '花期跨冬春' },
    },
    description: '日本早春象征，比樱花早开。汤岛天满宫梅园闻名，花语高洁。',
  },
  // 首尔
  {
    id: 'seoul-pheasant', type: 'animal', animalClass: 'bird',
    name: '韩国环颈雉', scientificName: 'Phasianus colchicus karpowi',
    region: '首尔·北汉山', continent: '亚洲',
    lat: 37.66, lng: 126.97, biome: 'temperate-forest', baseTemp: 12, color: '#dc2626',
    wikiTitle: 'Ring-necked_pheasant',
    seasons: {
      spring: { state: 'breeding', temp: 14, precipitation: 90, note: '雄鸟求偶鸣叫' },
      summer: { state: 'breeding', temp: 25, precipitation: 300, note: '育雏草丛' },
      autumn: { state: 'active', temp: 14, precipitation: 80, note: '觅食种子' },
      winter: { state: 'active', temp: -3, precipitation: 30, note: '群栖雪地' },
    },
    description: '韩国国鸟，雄鸟羽色华丽。北汉山国家公园常见。',
  },
  // 新德里
  {
    id: 'delhi-peacock', type: 'animal', animalClass: 'bird',
    name: '蓝孔雀', scientificName: 'Pavo cristatus',
    region: '新德里·总统府', continent: '亚洲',
    lat: 28.61, lng: 77.21, biome: 'monsoon-forest', baseTemp: 25, color: '#0ea5e9',
    wikiTitle: 'Indian_peafowl',
    seasons: {
      spring: { state: 'breeding', temp: 30, precipitation: 20, note: '热季开屏求偶' },
      summer: { state: 'breeding', temp: 33, precipitation: 200, note: '雨季育雏' },
      autumn: { state: 'active', temp: 26, precipitation: 40, note: '脱羽换毛' },
      winter: { state: 'active', temp: 14, precipitation: 10, note: '群栖觅食' },
    },
    description: '印度国鸟，雄鸟尾屏开屏达1.5米。新德里市区公园常见。',
  },
  // 曼谷
  {
    id: 'bangkok-orchid', type: 'plant',
    name: '泰国兰花', scientificName: 'Dendrobium nobile',
    region: '曼谷·王宫', continent: '亚洲',
    lat: 13.75, lng: 100.49, biome: 'tropical-rainforest', baseTemp: 28, color: '#c084fc',
    wikiTitle: 'Dendrobium_nobile',
    seasons: {
      spring: { state: 'flowering', temp: 30, precipitation: 80, note: '热季盛花' },
      summer: { state: 'evergreen', temp: 30, precipitation: 300, note: '雨季旺盛' },
      autumn: { state: 'evergreen', temp: 28, precipitation: 200, note: '常绿生长' },
      winter: { state: 'evergreen', temp: 26, precipitation: 30, note: '旱季常绿' },
    },
    description: '泰国国花之一，热带附生兰。曼谷花卉市场兰花交易量全球第一。',
  },
  // 新加坡
  {
    id: 'singapore-orchid', type: 'plant',
    name: '卓锦万代兰', scientificName: 'Papilionanthe Miss Joaquim',
    region: '新加坡·植物园', continent: '亚洲',
    lat: 1.31, lng: 103.81, biome: 'tropical-rainforest', baseTemp: 27, color: '#d946ef',
    wikiTitle: 'Vanda_%27Miss_Joaquim%27',
    seasons: {
      spring: { state: 'flowering', temp: 28, precipitation: 180, note: '全年开花' },
      summer: { state: 'flowering', temp: 29, precipitation: 170, note: '雨季盛花' },
      autumn: { state: 'flowering', temp: 28, precipitation: 200, note: '持续开花' },
      winter: { state: 'flowering', temp: 27, precipitation: 240, note: '雨季开花' },
    },
    description: '新加坡国花，杂交兰花，全年开花。1893年由 Agnes Joaquim 培育。',
  },
  // 雅加达
  {
    id: 'jakarta-teak', type: 'plant',
    name: '爪哇柚木', scientificName: 'Tectona grandis',
    region: '雅加达·独立广场', continent: '亚洲',
    lat: -6.18, lng: 106.83, biome: 'monsoon-forest', baseTemp: 27, color: '#4ade80',
    wikiTitle: 'Tectona_grandis',
    seasons: {
      spring: { state: 'sprouting', temp: 29, precipitation: 100, note: '南半球雨季前新叶' },
      summer: { state: 'flowering', temp: 28, precipitation: 250, note: '雨季繁茂' },
      autumn: { state: 'fruiting', temp: 28, precipitation: 150, note: '核果成熟' },
      winter: { state: 'deciduous', temp: 27, precipitation: 60, note: '旱季落叶' },
    },
    description: '印尼名贵用材，雅加达行道树。雨季繁茂旱季落叶。',
  },
  // 迪拜
  {
    id: 'dubai-falcon', type: 'animal', animalClass: 'bird',
    name: '隼', scientificName: 'Falco peregrinus',
    region: '迪拜·沙漠', continent: '亚洲',
    lat: 25.20, lng: 55.27, biome: 'desert', baseTemp: 28, color: '#a16207',
    wikiTitle: 'Peregrine_falcon',
    seasons: {
      spring: { state: 'breeding', temp: 28, precipitation: 10, note: '岩壁筑巢' },
      summer: { state: 'active', temp: 40, precipitation: 2, note: '清晨黄昏捕猎' },
      autumn: { state: 'migrating', temp: 30, precipitation: 5, note: '迁徙路径' },
      winter: { state: 'active', temp: 18, precipitation: 15, note: '温和季活跃' },
    },
    description: '阿联酋国鸟，阿拉伯文化象征。最快俯冲时速390公里。',
  },
  // 伊斯坦布尔
  {
    id: 'istanbul-tulip', type: 'plant',
    name: '郁金香', scientificName: 'Tulipa',
    region: '伊斯坦布尔·苏丹艾哈迈德广场', continent: '亚洲',
    lat: 41.01, lng: 28.98, biome: 'temperate-forest', baseTemp: 14, color: '#ef4444',
    wikiTitle: 'Tulip',
    seasons: {
      spring: { state: 'flowering', temp: 13, precipitation: 60, note: '4月郁金香节' },
      summer: { state: 'dormant', temp: 24, precipitation: 30, note: '鳞茎休眠' },
      autumn: { state: 'sprouting', temp: 15, precipitation: 70, note: '生根' },
      winter: { state: 'dormant', temp: 6, precipitation: 90, note: '春化需冷' },
    },
    description: '土耳其国花，奥斯曼宫廷传入荷兰。伊斯坦布尔四月郁金香节闻名。',
  },
  // 加德满都
  {
    id: 'kathmandu-rhodo', type: 'plant',
    name: '喜马拉雅杜鹃', scientificName: 'Rhododendron arboreum',
    region: '加德满都·河谷', continent: '亚洲',
    lat: 27.70, lng: 85.33, biome: 'alpine', baseTemp: 18, color: '#dc2626',
    wikiTitle: 'Rhododendron_arboreum',
    seasons: {
      spring: { state: 'flowering', temp: 20, precipitation: 80, note: '满山红花开' },
      summer: { state: 'evergreen', temp: 24, precipitation: 350, note: '雨季常绿' },
      autumn: { state: 'evergreen', temp: 18, precipitation: 60, note: '常绿' },
      winter: { state: 'evergreen', temp: 10, precipitation: 30, note: '低海拔常绿' },
    },
    description: '尼泊尔国花，树形杜鹃高10米。喜马拉雅山坡春季满山红。',
  },
  // 河内
  {
    id: 'hanoi-lotus', type: 'plant',
    name: '荷花', scientificName: 'Nelumbo nucifera',
    region: '河内·西湖', continent: '亚洲',
    lat: 21.06, lng: 105.82, biome: 'wetland', baseTemp: 24, color: '#f9a8d4',
    wikiTitle: 'Nelumbo_nucifera',
    seasons: {
      spring: { state: 'sprouting', temp: 24, precipitation: 80, note: '藕芽萌发' },
      summer: { state: 'flowering', temp: 30, precipitation: 250, note: '盛花期6-8月' },
      autumn: { state: 'fruiting', temp: 25, precipitation: 120, note: '莲蓬成熟' },
      winter: { state: 'dormant', temp: 17, precipitation: 30, note: '藕茎休眠' },
    },
    description: '越南国花，河内西湖荷花闻名。出淤泥而不染，佛教圣花。',
  },
  // 吉隆坡
  {
    id: 'kl-hibiscus', type: 'plant',
    name: '大红花', scientificName: 'Hibiscus rosa-sinensis',
    region: '吉隆坡·独立广场', continent: '亚洲',
    lat: 3.15, lng: 101.70, biome: 'tropical-rainforest', baseTemp: 27, color: '#dc2626',
    wikiTitle: 'Hibiscus_rosa-sinensis',
    seasons: {
      spring: { state: 'flowering', temp: 28, precipitation: 200, note: '全年开花' },
      summer: { state: 'flowering', temp: 28, precipitation: 180, note: '雨季盛花' },
      autumn: { state: 'flowering', temp: 27, precipitation: 250, note: '持续开花' },
      winter: { state: 'flowering', temp: 27, precipitation: 220, note: '常花' },
    },
    description: '马来西亚国花，红色五瓣。吉隆坡全城绿化带常见。',
  },
  // 马尼拉
  {
    id: 'manila-narra', type: 'plant',
    name: '纳拉树', scientificName: 'Pterocarpus indicus',
    region: '马尼拉·黎刹公园', continent: '亚洲',
    lat: 14.58, lng: 120.98, biome: 'monsoon-forest', baseTemp: 27, color: '#ca8a04',
    wikiTitle: 'Pterocarpus_indicus',
    seasons: {
      spring: { state: 'flowering', temp: 29, precipitation: 50, note: '热季黄花' },
      summer: { state: 'evergreen', temp: 29, precipitation: 350, note: '雨季繁茂' },
      autumn: { state: 'evergreen', temp: 27, precipitation: 200, note: '常绿' },
      winter: { state: 'evergreen', temp: 26, precipitation: 60, note: '旱季常绿' },
    },
    description: '菲律宾国树，名贵硬木。马尼拉行道树，黄花美丽。',
  },
  // 乌兰巴托
  {
    id: 'ulaanbaatar-przewalski', type: 'animal', animalClass: 'mammal',
    name: '普氏野马', scientificName: 'Equus ferus przewalskii',
    region: '乌兰巴托·杭爱山', continent: '亚洲',
    lat: 47.92, lng: 106.92, biome: 'temperate-grassland', baseTemp: -2, color: '#a16207',
    wikiTitle: 'Przewalski%27s_horse',
    seasons: {
      spring: { state: 'breeding', temp: 2, precipitation: 30, note: '雪融产驹' },
      summer: { state: 'active', temp: 18, precipitation: 90, note: '草原觅食' },
      autumn: { state: 'active', temp: 2, precipitation: 25, note: '储脂肪' },
      winter: { state: 'active', temp: -25, precipitation: 10, note: '刨雪觅草' },
    },
    description: '蒙古国宝，世界唯一真正野生马。曾野外灭绝，重引入成功。',
  },

  // ===== 欧洲 =====
  // 伦敦
  {
    id: 'london-rose', type: 'plant',
    name: '英国玫瑰', scientificName: 'Rosa',
    region: '伦敦·摄政公园', continent: '欧洲',
    lat: 51.53, lng: -0.15, biome: 'temperate-forest', baseTemp: 11, color: '#f43f5e',
    wikiTitle: 'Rosa',
    seasons: {
      spring: { state: 'sprouting', temp: 12, precipitation: 50, note: '新叶萌发' },
      summer: { state: 'flowering', temp: 19, precipitation: 45, note: '盛花期' },
      autumn: { state: 'fruiting', temp: 13, precipitation: 70, note: '蔷薇果红' },
      winter: { state: 'dormant', temp: 5, precipitation: 60, note: '修剪休眠' },
    },
    description: '英国国花（都铎玫瑰），摄政公园玫瑰园有1.2万株。',
  },
  // 巴黎
  {
    id: 'paris-iris', type: 'plant',
    name: '鸢尾花', scientificName: 'Iris',
    region: '巴黎·莫奈花园', continent: '欧洲',
    lat: 48.86, lng: 2.35, biome: 'temperate-forest', baseTemp: 12, color: '#7c3aed',
    wikiTitle: 'Iris_(plant)',
    seasons: {
      spring: { state: 'flowering', temp: 13, precipitation: 50, note: '5月盛花' },
      summer: { state: 'evergreen', temp: 20, precipitation: 50, note: '绿叶常驻' },
      autumn: { state: 'deciduous', temp: 13, precipitation: 60, note: '叶枯休眠' },
      winter: { state: 'dormant', temp: 5, precipitation: 50, note: '根茎越冬' },
    },
    description: '法国国花（金百合原型），莫奈画过著名鸢尾系列。',
  },
  // 柏林
  {
    id: 'berlin-linden', type: 'plant',
    name: '心叶椴', scientificName: 'Tilia cordata',
    region: '柏林·菩提树下大街', continent: '欧洲',
    lat: 52.52, lng: 13.40, biome: 'temperate-forest', baseTemp: 9, color: '#84cc16',
    wikiTitle: 'Tilia_cordata',
    seasons: {
      spring: { state: 'sprouting', temp: 10, precipitation: 50, note: '心形新叶' },
      summer: { state: 'flowering', temp: 19, precipitation: 60, note: '7月芳香小花' },
      autumn: { state: 'deciduous', temp: 11, precipitation: 50, note: '黄叶脱落' },
      winter: { state: 'dormant', temp: 1, precipitation: 40, note: '裸枝休眠' },
    },
    description: '柏林象征，"菩提树下大街"得名。德国传统蜜源植物。',
  },
  // 罗马
  {
    id: 'rome-wolf', type: 'animal', animalClass: 'mammal',
    name: '意大利狼', scientificName: 'Canis lupus italicus',
    region: '罗马·阿布鲁佐国家公园', continent: '欧洲',
    lat: 41.90, lng: 12.50, biome: 'temperate-forest', baseTemp: 15, color: '#52525b',
    wikiTitle: 'Italian_wolf',
    seasons: {
      spring: { state: 'breeding', temp: 16, precipitation: 70, note: '洞穴产崽' },
      summer: { state: 'hunting', temp: 25, precipitation: 40, note: '夜间猎野猪' },
      autumn: { state: 'active', temp: 17, precipitation: 110, note: '幼狼学猎' },
      winter: { state: 'hunting', temp: 7, precipitation: 80, note: '群体猎鹿' },
    },
    description: '意大利亚种，罗马建城传说母狼哺育罗慕路斯。阿布鲁佐重引入成功。',
  },
  // 马德里
  {
    id: 'madrid-bull', type: 'animal', animalClass: 'mammal',
    name: '西班牙公牛', scientificName: 'Bos taurus',
    region: '马德里·萨拉戈萨草原', continent: '欧洲',
    lat: 40.42, lng: -3.70, biome: 'mediterranean', baseTemp: 14, color: '#1e293b',
    wikiTitle: 'Spanish_Fighting_Bull',
    seasons: {
      spring: { state: 'breeding', temp: 16, precipitation: 50, note: '草原产犊' },
      summer: { state: 'active', temp: 27, precipitation: 10, note: '干季耐热' },
      autumn: { state: 'active', temp: 16, precipitation: 60, note: '放牧觅食' },
      winter: { state: 'active', temp: 6, precipitation: 50, note: '低地越冬' },
    },
    description: '西班牙文化象征，斗牛传统（争议）。黑毛勇猛，Osborne 公牛广告牌成地标。',
  },
  // 莫斯科
  {
    id: 'moscow-birch', type: 'plant',
    name: '白桦', scientificName: 'Betula pendula',
    region: '莫斯科·高尔基公园', continent: '欧洲',
    lat: 55.75, lng: 37.62, biome: 'boreal-forest', baseTemp: 4, color: '#f1f5f9',
    wikiTitle: 'Betula_pendula',
    seasons: {
      spring: { state: 'sprouting', temp: 5, precipitation: 40, note: '树液流动采汁' },
      summer: { state: 'evergreen', temp: 18, precipitation: 80, note: '绿叶茂盛' },
      autumn: { state: 'deciduous', temp: 4, precipitation: 60, note: '金黄落叶' },
      winter: { state: 'dormant', temp: -10, precipitation: 40, note: '雪白树干休眠' },
    },
    description: '俄罗斯国树，白皮挺立。莫斯科周边泰加林主角，文化象征。',
  },
  // 斯德哥尔摩
  {
    id: 'stockholm-moose', type: 'animal', animalClass: 'mammal',
    name: '驼鹿', scientificName: 'Alces alces',
    region: '斯德哥尔摩·群岛森林', continent: '欧洲',
    lat: 59.33, lng: 18.07, biome: 'boreal-forest', baseTemp: 5, color: '#78350f',
    wikiTitle: 'Moose',
    seasons: {
      spring: { state: 'breeding', temp: 6, precipitation: 40, note: '产崽' },
      summer: { state: 'active', temp: 17, precipitation: 70, note: '湖泊觅食水草' },
      autumn: { state: 'breeding', temp: 6, precipitation: 60, note: '发情期角斗' },
      winter: { state: 'active', temp: -5, precipitation: 30, note: '雪地啃树皮' },
    },
    description: '瑞典"森林之王"，北欧最大陆生动物。斯德哥尔摩群岛常见。',
  },
  // 阿姆斯特丹
  {
    id: 'amsterdam-tulip', type: 'plant',
    name: '荷兰郁金香', scientificName: 'Tulipa gesneriana',
    region: '阿姆斯特丹·库肯霍夫', continent: '欧洲',
    lat: 52.26, lng: 4.55, biome: 'temperate-forest', baseTemp: 10, color: '#ec4899',
    wikiTitle: 'Tulipa_gesneriana',
    seasons: {
      spring: { state: 'flowering', temp: 11, precipitation: 50, note: '4-5月花海' },
      summer: { state: 'dormant', temp: 18, precipitation: 70, note: '鳞茎挖出' },
      autumn: { state: 'sprouting', temp: 11, precipitation: 80, note: '秋季种植' },
      winter: { state: 'dormant', temp: 3, precipitation: 60, note: '春化需冷' },
    },
    description: '荷兰国花，库肯霍夫花园700万球茎。世界郁金香之都。',
  },
  // 雅典
  {
    id: 'athens-olive', type: 'plant',
    name: '雅典橄榄', scientificName: 'Olea europaea',
    region: '雅典·卫城', continent: '欧洲',
    lat: 37.97, lng: 23.73, biome: 'mediterranean', baseTemp: 18, color: '#84cc16',
    wikiTitle: 'Olive',
    seasons: {
      spring: { state: 'flowering', temp: 17, precipitation: 40, note: '白色小花' },
      summer: { state: 'fruiting', temp: 28, precipitation: 5, note: '干季果实膨大' },
      autumn: { state: 'fruiting', temp: 20, precipitation: 60, note: '橄榄采收' },
      winter: { state: 'evergreen', temp: 11, precipitation: 80, note: '雨季常绿' },
    },
    description: '雅典娜赠雅典人的礼物，卫城古橄榄树传说千年。地中海文明象征。',
  },
  // 奥斯陆
  {
    id: 'oslo-spruce', type: 'plant',
    name: '挪威云杉', scientificName: 'Picea abies',
    region: '奥斯陆·北马尔卡森林', continent: '欧洲',
    lat: 59.91, lng: 10.75, biome: 'boreal-forest', baseTemp: 4, color: '#166534',
    wikiTitle: 'Norway_spruce',
    seasons: {
      spring: { state: 'sprouting', temp: 5, precipitation: 50, note: '新针叶' },
      summer: { state: 'evergreen', temp: 16, precipitation: 80, note: '深绿茂盛' },
      autumn: { state: 'evergreen', temp: 5, precipitation: 90, note: '球果下垂' },
      winter: { state: 'dormant', temp: -6, precipitation: 50, note: '雪覆常绿' },
    },
    description: '挪威国树，圣诞树原型。奥斯陆每年向伦敦赠巨型云杉作圣诞树。',
  },
  // 雷克雅未克
  {
    id: 'reykjavik-puffin', type: 'animal', animalClass: 'bird',
    name: '北极海鹦', scientificName: 'Fratercula arctica',
    region: '雷克雅未克·韦斯特曼纳群岛', continent: '欧洲',
    lat: 63.43, lng: -20.27, biome: 'tundra', baseTemp: 4, color: '#1e293b',
    wikiTitle: 'Atlantic_puffin',
    seasons: {
      spring: { state: 'breeding', temp: 4, precipitation: 70, note: '4月返岸挖洞筑巢' },
      summer: { state: 'breeding', temp: 11, precipitation: 70, note: '育雏，叼鱼串' },
      autumn: { state: 'migrating', temp: 6, precipitation: 90, note: '8月离岸远海' },
      winter: { state: 'active', temp: 2, precipitation: 80, note: '远海漂浮生活' },
    },
    description: '冰岛非官方国鸟，彩色喙"海洋小丑"。韦斯特曼纳群岛全球最大繁殖地。',
  },

  // ===== 非洲 =====
  // 开罗
  {
    id: 'cairo-vulture', type: 'animal', animalClass: 'bird',
    name: '埃及秃鹫', scientificName: 'Neophron percnopterus',
    region: '开罗·吉萨金字塔', continent: '非洲',
    lat: 29.98, lng: 31.13, biome: 'desert', baseTemp: 22, color: '#f1f5f9',
    wikiTitle: 'Egyptian_vulture',
    seasons: {
      spring: { state: 'breeding', temp: 24, precipitation: 5, note: '岩缝筑巢' },
      summer: { state: 'active', temp: 33, precipitation: 0, note: '清晨觅食腐肉' },
      autumn: { state: 'migrating', temp: 25, precipitation: 3, note: '南迁越冬' },
      winter: { state: 'migrating', temp: 15, precipitation: 10, note: '撒哈拉以南越冬' },
    },
    description: '古埃及神圣之鸟，法老护身符号。濒危，金字塔附近仍可见。',
  },
  // 内罗毕
  {
    id: 'nairobi-giraffe', type: 'animal', animalClass: 'mammal',
    name: '罗斯柴尔德长颈鹿', scientificName: 'Giraffa camelopardalis rothschildi',
    region: '内罗毕·长颈鹿中心', continent: '非洲',
    lat: -1.39, lng: 36.75, biome: 'savanna', baseTemp: 19, color: '#ca8a04',
    wikiTitle: 'Rothschild%27s_giraffe',
    seasons: {
      spring: { state: 'breeding', temp: 20, precipitation: 80, note: '长雨季产仔' },
      summer: { state: 'active', temp: 21, precipitation: 40, note: '旱季采食金合欢' },
      autumn: { state: 'active', temp: 19, precipitation: 100, note: '短雨季' },
      winter: { state: 'active', temp: 17, precipitation: 30, note: '旱季觅食' },
    },
    description: '濒危亚种，全球仅1500头。内罗毕长颈鹿中心可近距离互动。',
  },
  // 开普敦
  {
    id: 'capetown-penguin', type: 'animal', animalClass: 'bird',
    name: '非洲企鹅', scientificName: 'Spheniscus demersus',
    region: '开普敦·博尔德斯海滩', continent: '非洲',
    lat: -34.20, lng: 18.45, biome: 'ocean', baseTemp: 17, color: '#1e293b',
    wikiTitle: 'African_penguin',
    seasons: {
      spring: { state: 'breeding', temp: 17, precipitation: 80, note: '南半球春季筑巢' },
      summer: { state: 'breeding', temp: 21, precipitation: 30, note: '育雏，海中捕鱼' },
      autumn: { state: 'active', temp: 18, precipitation: 70, note: '换羽期禁食' },
      winter: { state: 'active', temp: 14, precipitation: 100, note: '雨季觅食' },
    },
    description: '南非特有，博尔德斯海滩企鹅群落闻名。叫声如驴叫，濒危。',
  },
  // 拉各斯
  {
    id: 'lagos-crown-eagle', type: 'animal', animalClass: 'bird',
    name: '冠鹰雕', scientificName: 'Stephanoaetus coronatus',
    region: '拉各斯·雨林边缘', continent: '非洲',
    lat: 6.52, lng: 3.38, biome: 'tropical-rainforest', baseTemp: 27, color: '#78350f',
    wikiTitle: 'Crowned_eagle',
    seasons: {
      spring: { state: 'breeding', temp: 28, precipitation: 120, note: '雨季前筑巢' },
      summer: { state: 'breeding', temp: 27, precipitation: 280, note: '雨季育雏' },
      autumn: { state: 'active', temp: 27, precipitation: 200, note: '猎猴类' },
      winter: { state: 'active', temp: 26, precipitation: 60, note: '旱季活跃' },
    },
    description: '非洲最猛林雕，可猎杀小型羚羊。西非雨林顶级掠食者。',
  },
  // 亚的斯亚贝巴
  {
    id: 'addis-coffee', type: 'plant',
    name: '阿拉比卡咖啡', scientificName: 'Coffea arabica',
    region: '亚的斯亚贝巴·高原', continent: '非洲',
    lat: 9.03, lng: 38.74, biome: 'alpine', baseTemp: 16, color: '#dc2626',
    wikiTitle: 'Coffea_arabica',
    seasons: {
      spring: { state: 'flowering', temp: 18, precipitation: 80, note: '雨季前白花' },
      summer: { state: 'fruiting', temp: 18, precipitation: 280, note: '大雨季果实膨大' },
      autumn: { state: 'fruiting', temp: 17, precipitation: 100, note: '红果采收' },
      winter: { state: 'evergreen', temp: 15, precipitation: 30, note: '旱季常绿' },
    },
    description: '咖啡原产地，埃塞俄比亚高原野生。全球咖啡基因库。',
  },
  // 卡萨布兰卡
  {
    id: 'casablanca-argan', type: 'plant',
    name: '摩洛哥坚果树', scientificName: 'Argania spinosa',
    region: '卡萨布兰卡·索维拉', continent: '非洲',
    lat: 33.57, lng: -7.59, biome: 'mediterranean', baseTemp: 18, color: '#a16207',
    wikiTitle: 'Argania',
    seasons: {
      spring: { state: 'flowering', temp: 18, precipitation: 30, note: '小花开放' },
      summer: { state: 'fruiting', temp: 25, precipitation: 2, note: '坚果成熟' },
      autumn: { state: 'fruiting', temp: 20, precipitation: 40, note: '榨油季' },
      winter: { state: 'evergreen', temp: 13, precipitation: 70, note: '雨季常绿' },
    },
    description: '摩洛哥特有，坚果油"液体黄金"。山羊爬树吃果奇观。',
  },
  // 达喀尔
  {
    id: 'dakar-baobab', type: 'plant',
    name: '猴面包树', scientificName: 'Adansonia digitata',
    region: '达喀尔·塞内加尔', continent: '非洲',
    lat: 14.69, lng: -17.45, biome: 'savanna', baseTemp: 25, color: '#a16207',
    wikiTitle: 'Adansonia_digitata',
    seasons: {
      spring: { state: 'sprouting', temp: 27, precipitation: 5, note: '旱季末新叶' },
      summer: { state: 'flowering', temp: 30, precipitation: 200, note: '雨季大白花' },
      autumn: { state: 'fruiting', temp: 28, precipitation: 100, note: '果荚成熟' },
      winter: { state: 'dormant', temp: 22, precipitation: 5, note: '旱季落叶储水' },
    },
    description: '非洲"生命之树"，树干可储水10万升。塞内加尔国树。',
  },
  // 约翰内斯堡
  {
    id: 'joburg-jacaranda', type: 'plant',
    name: '蓝花楹', scientificName: 'Jacaranda mimosifolia',
    region: '约翰内斯堡·普利托利亚', continent: '非洲',
    lat: -26.20, lng: 28.05, biome: 'temperate-forest', baseTemp: 16, color: '#7c3aed',
    wikiTitle: 'Jacaranda_mimosifolia',
    seasons: {
      spring: { state: 'flowering', temp: 18, precipitation: 70, note: '南半球春10月紫花海' },
      summer: { state: 'evergreen', temp: 22, precipitation: 120, note: '雨季绿叶' },
      autumn: { state: 'deciduous', temp: 16, precipitation: 60, note: '叶黄脱落' },
      winter: { state: 'dormant', temp: 10, precipitation: 20, note: '裸枝休眠' },
    },
    description: '普利托利亚"蓝花楹之城"，南半球10月紫花海震撼。约堡行道树之王。',
  },
]
