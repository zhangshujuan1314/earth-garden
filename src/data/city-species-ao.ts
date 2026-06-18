import type { Species } from '@/types/plant'

/**
 * 城市标志性物种数据集 — 北美洲、南美洲、大洋洲、极地
 * 每个城市精选 1-2 种最具代表性的动植物
 * 坐标采用 WGS84 经纬度，精确到小数点后两位
 * wikiTitle 为 Wikipedia 英文文章标题（空格用下划线）
 */
export const CITY_SPECIES_AO: Species[] = [
  // ============================================================
  // 北美洲 North America
  // ============================================================

  // ----- 纽约 New York -----
  {
    id: 'white-tailed-deer',
    type: 'animal', animalClass: 'mammal',
    name: '白尾鹿', scientificName: 'Odocoileus virginianus',
    region: '纽约·中央公园', continent: '北美洲',
    lat: 40.78, lng: -73.97, biome: 'temperate-forest', baseTemp: 13, color: '#a16207',
    wikiTitle: 'White-tailed_deer',
    seasons: {
      spring: { state: 'breeding', temp: 13, precipitation: 100, note: '产仔期，幼鹿斑点伪装' },
      summer: { state: 'active', temp: 26, precipitation: 110, note: '林缘觅食嫩叶' },
      autumn: { state: 'breeding', temp: 14, precipitation: 90, note: '发情期，雄鹿鸣角' },
      winter: { state: 'active', temp: 0, precipitation: 60, note: '群集越冬食嫩枝' },
    },
    description: '北美最常见的鹿，尾下白色受惊时翘起警示。中央公园常年栖息，城市生态适应典范。',
  },
  {
    id: 'american-sycamore',
    type: 'plant',
    name: '美国梧桐', scientificName: 'Platanus occidentalis',
    region: '纽约·哈德逊河谷', continent: '北美洲',
    lat: 40.71, lng: -74.01, biome: 'temperate-forest', baseTemp: 13, color: '#84cc16',
    wikiTitle: 'Platanus_occidentalis',
    seasons: {
      spring: { state: 'sprouting', temp: 14, precipitation: 100, note: '新叶展开，柔荑花序' },
      summer: { state: 'evergreen', temp: 26, precipitation: 110, note: '阔叶茂盛遮荫' },
      autumn: { state: 'deciduous', temp: 14, precipitation: 90, note: '叶黄落，球果悬挂' },
      winter: { state: 'dormant', temp: 0, precipitation: 60, note: '斑驳树皮裸枝休眠' },
    },
    description: '北美东部原生巨树，树干可达3米直径。迷彩斑驳树皮自剥脱落，是纽约行道树经典。',
  },

  // ----- 洛杉矶 Los Angeles -----
  {
    id: 'california-quail',
    type: 'animal', animalClass: 'bird',
    name: '加州鹑', scientificName: 'Callipepla californica',
    region: '洛杉矶·格里菲斯公园', continent: '北美洲',
    lat: 34.13, lng: -118.30, biome: 'mediterranean', baseTemp: 19, color: '#7c3aed',
    wikiTitle: 'California_quail',
    seasons: {
      spring: { state: 'breeding', temp: 18, precipitation: 40, note: '求偶鸣叫，地面筑巢' },
      summer: { state: 'active', temp: 24, precipitation: 5, note: '干旱季群集觅食种子' },
      autumn: { state: 'active', temp: 20, precipitation: 15, note: '幼鸟加入群队' },
      winter: { state: 'active', temp: 13, precipitation: 80, note: '雨季活跃，灌木丛栖息' },
    },
    description: '加州州鸟，头顶弯曲黑色冠羽如逗号。群居地栖，叫声清脆"chi-CA-go"。',
  },
  {
    id: 'california-poppy',
    type: 'plant',
    name: '加州罂粟', scientificName: 'Eschscholzia californica',
    region: '洛杉矶·安蒂洛普山谷', continent: '北美洲',
    lat: 34.74, lng: -118.40, biome: 'mediterranean', baseTemp: 19, color: '#f97316',
    wikiTitle: 'Eschscholzia_californica',
    seasons: {
      spring: { state: 'flowering', temp: 18, precipitation: 40, note: '橙色花海铺满山谷' },
      summer: { state: 'dormant', temp: 30, precipitation: 5, note: '干季休眠避暑' },
      autumn: { state: 'dormant', temp: 20, precipitation: 15, note: '种子散布休眠' },
      winter: { state: 'sprouting', temp: 13, precipitation: 80, note: '雨季萌发莲座叶' },
    },
    description: '加州州花，春季整片山野染成橙色。花瓣夜间闭合，阴天也会收拢。',
  },

  // ----- 芝加哥 Chicago -----
  {
    id: 'northern-cardinal',
    type: 'animal', animalClass: 'bird',
    name: '红衣主教鸟', scientificName: 'Cardinalis cardinalis',
    region: '芝加哥·密歇根湖畔', continent: '北美洲',
    lat: 41.88, lng: -87.63, biome: 'temperate-forest', baseTemp: 10, color: '#dc2626',
    wikiTitle: 'Northern_cardinal',
    seasons: {
      spring: { state: 'breeding', temp: 12, precipitation: 90, note: '雄鸟鸣唱求偶领地' },
      summer: { state: 'breeding', temp: 24, precipitation: 100, note: '育雏两窝，食种子昆虫' },
      autumn: { state: 'active', temp: 13, precipitation: 80, note: '成对觅食浆果' },
      winter: { state: 'active', temp: -5, precipitation: 50, note: '不迁徙，雪中红羽醒目' },
    },
    description: '北美七州州鸟，雄鸟通体鲜红配黑面罩，全年留鸟。冬季雪中红色身影格外醒目。',
  },
  {
    id: 'switchgrass',
    type: 'plant',
    name: '柳枝稷', scientificName: 'Panicum virgatum',
    region: '芝加哥·草原复原区', continent: '北美洲',
    lat: 41.88, lng: -87.63, biome: 'temperate-grassland', baseTemp: 10, color: '#a3e635',
    wikiTitle: 'Panicum_virgatum',
    seasons: {
      spring: { state: 'sprouting', temp: 12, precipitation: 90, note: '暖季萌发，新秆直立' },
      summer: { state: 'flowering', temp: 24, precipitation: 100, note: '圆锥花序展开' },
      autumn: { state: 'deciduous', temp: 13, precipitation: 80, note: '秆叶转金黄' },
      winter: { state: 'dormant', temp: -5, precipitation: 50, note: '枯秆挺立越冬' },
    },
    description: '北美高草草原代表种，深根耐旱。伊利诺伊州"草原之州"的原生植被，亦是生物燃料作物。',
  },

  // ----- 多伦多 Toronto -----
  {
    id: 'american-beaver',
    type: 'animal', animalClass: 'mammal',
    name: '美洲河狸', scientificName: 'Castor canadensis',
    region: '多伦多·安大略湖', continent: '北美洲',
    lat: 43.65, lng: -79.38, biome: 'wetland', baseTemp: 8, color: '#92400e',
    wikiTitle: 'American_beaver',
    seasons: {
      spring: { state: 'breeding', temp: 10, precipitation: 80, note: '筑坝修巢，幼崽出水' },
      summer: { state: 'active', temp: 22, precipitation: 80, note: '伐木储备树枝' },
      autumn: { state: 'active', temp: 12, precipitation: 85, note: '堆积水下食物库' },
      winter: { state: 'active', temp: -7, precipitation: 60, note: '冰下巢穴活动' },
    },
    description: '加拿大国兽，"自然界工程师"。门牙不断生长，筑坝改变水文。多伦多河谷常见。',
  },
  {
    id: 'eastern-white-pine',
    type: 'plant',
    name: '北美白松', scientificName: 'Pinus strobus',
    region: '多伦多·阿冈昆省立公园', continent: '北美洲',
    lat: 43.65, lng: -79.38, biome: 'temperate-forest', baseTemp: 8, color: '#16a34a',
    wikiTitle: 'Pinus_strobus',
    seasons: {
      spring: { state: 'sprouting', temp: 10, precipitation: 80, note: '新针叶与球花' },
      summer: { state: 'evergreen', temp: 22, precipitation: 80, note: '常绿，球果发育' },
      autumn: { state: 'fruiting', temp: 12, precipitation: 85, note: '球果成熟裂开' },
      winter: { state: 'evergreen', temp: -7, precipitation: 60, note: '雪覆常绿，针叶抗寒' },
    },
    description: '安大略省树，曾是不列颠海军造船mast首选。柔5针一束，是北美东部最高大的针叶树。',
  },

  // ----- 温哥华 Vancouver -----
  {
    id: 'steller-sea-lion',
    type: 'animal', animalClass: 'mammal',
    name: '北海狮', scientificName: 'Eumetopias jubatus',
    region: '温哥华·史蒂夫斯顿渔港', continent: '北美洲',
    lat: 49.13, lng: -123.18, biome: 'ocean', baseTemp: 11, color: '#57534e',
    wikiTitle: 'Steller_sea_lion',
    seasons: {
      spring: { state: 'breeding', temp: 11, precipitation: 90, note: '雄性登陆繁殖地' },
      summer: { state: 'breeding', temp: 17, precipitation: 50, note: '海礁育幼，雄性禁食守护' },
      autumn: { state: 'active', temp: 13, precipitation: 120, note: '分散觅食鲑鱼' },
      winter: { state: 'active', temp: 7, precipitation: 150, note: '近海越冬，群栖浮木' },
    },
    description: '北海狮属唯一物种，最大海狮，雄性重达1吨。温哥华渔港码头常可见其懒卧浮排。',
  },
  {
    id: 'douglas-fir',
    type: 'plant',
    name: '花旗松', scientificName: 'Pseudotsuga menziesii',
    region: '温哥华·斯坦利公园', continent: '北美洲',
    lat: 49.30, lng: -123.14, biome: 'temperate-forest', baseTemp: 11, color: '#15803d',
    wikiTitle: 'Pseudotsuga_menziesii',
    seasons: {
      spring: { state: 'sprouting', temp: 12, precipitation: 90, note: '新梢萌发，球花开放' },
      summer: { state: 'evergreen', temp: 17, precipitation: 50, note: '干季常绿，球果发育' },
      autumn: { state: 'fruiting', temp: 13, precipitation: 120, note: '球果成熟，苞片三裂' },
      winter: { state: 'evergreen', temp: 7, precipitation: 150, note: '雨季常绿挺立' },
    },
    description: '不列颠哥伦比亚省省树，北美第二高树种，可达100米。温哥华斯坦利公园古森林霸主。',
  },

  // ----- 墨西哥城 Mexico City -----
  {
    id: 'axolotl',
    type: 'animal', animalClass: 'amphibian',
    name: '墨西哥钝口螈', scientificName: 'Ambystoma mexicanum',
    region: '墨西哥城·霍奇米尔科', continent: '北美洲',
    lat: 19.26, lng: -99.10, biome: 'wetland', baseTemp: 18, color: '#f9a8d4',
    wikiTitle: 'Axolotl',
    seasons: {
      spring: { state: 'breeding', temp: 20, precipitation: 25, note: '旱季末求偶产卵' },
      summer: { state: 'active', temp: 22, precipitation: 150, note: '雨季水位上涨，幼体孵出' },
      autumn: { state: 'active', temp: 19, precipitation: 60, note: '持续幼态成长' },
      winter: { state: 'active', temp: 15, precipitation: 10, note: '干凉季缓慢活动' },
    },
    description: '"永不长大"的两栖类，保留幼态鳃终生水栖。霍奇米尔科运河特有，野生极危。',
  },
  {
    id: 'dahlia',
    type: 'plant',
    name: '大丽花', scientificName: 'Dahlia pinnata',
    region: '墨西哥城·宪法广场', continent: '北美洲',
    lat: 19.43, lng: -99.13, biome: 'temperate-grassland', baseTemp: 18, color: '#ec4899',
    wikiTitle: 'Dahlia',
    seasons: {
      spring: { state: 'sprouting', temp: 20, precipitation: 25, note: '块根萌芽，新株生长' },
      summer: { state: 'flowering', temp: 22, precipitation: 150, note: '雨季盛花，花色缤纷' },
      autumn: { state: 'flowering', temp: 19, precipitation: 60, note: '持续花期至霜前' },
      winter: { state: 'dormant', temp: 15, precipitation: 10, note: '地上部枯，块根休眠' },
    },
    description: '墨西哥国花，原产墨西哥高原。块根繁殖，花序形态多样，全球园艺培育数千品种。',
  },

  // ----- 火奴鲁鲁 Honolulu -----
  {
    id: 'nene',
    type: 'animal', animalClass: 'bird',
    name: '夏威夷雁', scientificName: 'Branta sandvicensis',
    region: '火奴鲁鲁·夏威夷火山国家公园', continent: '北美洲',
    lat: 19.42, lng: -155.29, biome: 'temperate-grassland', baseTemp: 22, color: '#78716c',
    wikiTitle: 'Nene_(bird)',
    seasons: {
      spring: { state: 'breeding', temp: 22, precipitation: 80, note: '雨季求偶筑巢' },
      summer: { state: 'breeding', temp: 25, precipitation: 40, note: '旱季育雏，雏雁学飞' },
      autumn: { state: 'active', temp: 24, precipitation: 60, note: '家族群觅食浆果' },
      winter: { state: 'active', temp: 21, precipitation: 100, note: '雨季群体活动' },
    },
    description: '夏威夷州鸟，世界最稀有的雁类。由加拿大雁演化而来，足蹼退化适应火山岩地形。',
  },
  {
    id: 'haleakala-silversword',
    type: 'plant',
    name: '银剑草', scientificName: 'Argyroxiphium sandwicense',
    region: '火奴鲁鲁·哈莱阿卡拉火山', continent: '北美洲',
    lat: 20.71, lng: -156.25, biome: 'alpine', baseTemp: 13, color: '#e2e8f0',
    wikiTitle: 'Argyroxiphium_sandwicense',
    seasons: {
      spring: { state: 'evergreen', temp: 13, precipitation: 100, note: '银色莲座叶持续生长' },
      summer: { state: 'evergreen', temp: 16, precipitation: 40, note: '高山旱季，银毛防晒' },
      autumn: { state: 'flowering', temp: 14, precipitation: 80, note: '数十年一生一次开花' },
      winter: { state: 'evergreen', temp: 10, precipitation: 150, note: '雨季缓慢生长' },
    },
    description: '夏威夷高山特有，银色剑状叶呈球状。生长50年后开出巨型花序随后枯死，单次结实。',
  },

  // ----- 迈阿密 Miami -----
  {
    id: 'american-crocodile',
    type: 'animal', animalClass: 'reptile',
    name: '美洲鳄', scientificName: 'Crocodylus acutus',
    region: '迈阿密·大沼泽地国家公园', continent: '北美洲',
    lat: 25.32, lng: -80.93, biome: 'mangrove', baseTemp: 25, color: '#4d7c0f',
    wikiTitle: 'American_crocodile',
    seasons: {
      spring: { state: 'breeding', temp: 26, precipitation: 90, note: '旱季末挖巢求偶' },
      summer: { state: 'breeding', temp: 29, precipitation: 200, note: '雨季孵化，母鳄护幼' },
      autumn: { state: 'active', temp: 26, precipitation: 130, note: '红树林水域觅食' },
      winter: { state: 'active', temp: 20, precipitation: 50, note: '凉爽季晒太阳调节体温' },
    },
    description: '耐咸水鳄鱼，吻狭长。佛罗里达南端是其美国唯一栖息地，与大沼泽地短吻鳄共存。',
  },
  {
    id: 'florida-panther',
    type: 'animal', animalClass: 'mammal',
    name: '佛罗里达美洲狮', scientificName: 'Puma concolor coryi',
    region: '迈阿密·大柏树自然保护区', continent: '北美洲',
    lat: 25.76, lng: -80.93, biome: 'wetland', baseTemp: 24, color: '#9a3412',
    wikiTitle: 'Florida_panther',
    seasons: {
      spring: { state: 'breeding', temp: 25, precipitation: 90, note: '母狮产崽，避开鳄鱼区' },
      summer: { state: 'hunting', temp: 29, precipitation: 200, note: '雨季夜猎鹿类' },
      autumn: { state: 'active', temp: 26, precipitation: 130, note: '幼狮学习捕猎' },
      winter: { state: 'active', temp: 20, precipitation: 50, note: '旱季领地巡视扩大' },
    },
    description: '北美最濒危猫科，野生仅约200只。美洲狮佛罗里达亚种，迈阿密郊外沼泽最后庇护所。',
  },

  // ----- 新奥尔良 New Orleans -----
  {
    id: 'american-alligator',
    type: 'animal', animalClass: 'reptile',
    name: '美洲短吻鳄', scientificName: 'Alligator mississippiensis',
    region: '新奥尔良·路易斯安那沼泽', continent: '北美洲',
    lat: 29.95, lng: -90.07, biome: 'wetland', baseTemp: 22, color: '#365314',
    wikiTitle: 'American_alligator',
    seasons: {
      spring: { state: 'breeding', temp: 23, precipitation: 120, note: '雄鳄吼叫求偶' },
      summer: { state: 'breeding', temp: 29, precipitation: 180, note: '母鳄筑巢护蛋，孵出幼鳄' },
      autumn: { state: 'active', temp: 24, precipitation: 110, note: '沼泽觅食鱼鸟' },
      winter: { state: 'hibernating', temp: 13, precipitation: 90, note: '挖洞冬眠避寒' },
    },
    description: '密西西比沼泽之王，吻宽圆。路易斯安那州标志性爬行动物，从濒危成功恢复。',
  },
  {
    id: 'southern-magnolia',
    type: 'plant',
    name: '南方木兰', scientificName: 'Magnolia grandiflora',
    region: '新奥尔良·法国区花园', continent: '北美洲',
    lat: 29.95, lng: -90.07, biome: 'temperate-forest', baseTemp: 22, color: '#fafafa',
    wikiTitle: 'Magnolia_grandiflora',
    seasons: {
      spring: { state: 'flowering', temp: 23, precipitation: 120, note: '巨大白花芳香盛开' },
      summer: { state: 'evergreen', temp: 29, precipitation: 180, note: '常绿，革质叶反光' },
      autumn: { state: 'fruiting', temp: 24, precipitation: 110, note: '球果种子鲜红悬垂' },
      winter: { state: 'evergreen', temp: 13, precipitation: 90, note: '常绿挺立' },
    },
    description: '美国南方标志性常绿大树，花大如盘奶香浓郁。新奥尔良老宅庭院的经典景观树。',
  },

  // ----- 西雅图 Seattle -----
  {
    id: 'orca',
    type: 'animal', animalClass: 'mammal',
    name: '虎鲸', scientificName: 'Orcinus orca',
    region: '西雅图·普吉特海湾', continent: '北美洲',
    lat: 47.60, lng: -122.34, biome: 'ocean', baseTemp: 11, color: '#0f172a',
    wikiTitle: 'Orca',
    seasons: {
      spring: { state: 'active', temp: 11, precipitation: 80, note: '追随鲑鱼回归普吉特湾' },
      summer: { state: 'breeding', temp: 16, precipitation: 30, note: '家族群活跃，跃身击浪' },
      autumn: { state: 'hunting', temp: 13, precipitation: 90, note: '猎食秋季回游鲑鱼' },
      winter: { state: 'active', temp: 8, precipitation: 130, note: '外海分散觅食' },
    },
    description: '"海洋之狼"，最大海豚科。西雅图南部居留型虎鲸家族世代传承方言，是城市象征。',
  },
  {
    id: 'sitka-spruce',
    type: 'plant',
    name: '西加云杉', scientificName: 'Picea sitchensis',
    region: '西雅图·奥林匹克半岛', continent: '北美洲',
    lat: 47.60, lng: -122.34, biome: 'temperate-forest', baseTemp: 11, color: '#0d9488',
    wikiTitle: 'Picea_sitchensis',
    seasons: {
      spring: { state: 'sprouting', temp: 12, precipitation: 80, note: '新针叶与球花' },
      summer: { state: 'evergreen', temp: 16, precipitation: 30, note: '干季常绿，球果发育' },
      autumn: { state: 'fruiting', temp: 13, precipitation: 90, note: '球果成熟散种' },
      winter: { state: 'evergreen', temp: 8, precipitation: 130, note: '雨季常绿，针叶硬挺' },
    },
    description: '北美最大云杉，可达100米。华盛顿州温带雨林巨树，木材是飞机与乐器名材。',
  },

  // ============================================================
  // 南美洲 South America
  // ============================================================

  // ----- 里约热内卢 Rio de Janeiro -----
  {
    id: 'muriqui',
    type: 'animal', animalClass: 'mammal',
    name: '绒毛蛛猴', scientificName: 'Brachyteles arachnoides',
    region: '里约热内卢·蒂茹卡森林', continent: '南美洲',
    lat: -22.91, lng: -43.17, biome: 'tropical-rainforest', baseTemp: 23, color: '#854d0e',
    wikiTitle: 'Muriqui',
    seasons: {
      spring: { state: 'breeding', temp: 24, precipitation: 130, note: '雨季求偶，群内和平' },
      summer: { state: 'active', temp: 27, precipitation: 180, note: '雨季盛期，食果叶' },
      autumn: { state: 'active', temp: 24, precipitation: 130, note: '树冠层觅食' },
      winter: { state: 'active', temp: 20, precipitation: 80, note: '旱季采食嫩叶' },
    },
    description: '美洲最大灵长类，"和平猴"无等级斗争。里约蒂茹卡城市森林庇护所的濒危瑰宝。',
  },
  {
    id: 'bromeliad-rio',
    type: 'plant',
    name: '艳红凤梨', scientificName: 'Aechmea fasciata',
    region: '里约热内卢·大西洋森林', continent: '南美洲',
    lat: -22.91, lng: -43.17, biome: 'tropical-rainforest', baseTemp: 23, color: '#e11d48',
    wikiTitle: 'Aechmea_fasciata',
    seasons: {
      spring: { state: 'sprouting', temp: 24, precipitation: 130, note: '雨季新叶丛生' },
      summer: { state: 'flowering', temp: 27, precipitation: 180, note: '粉色苞片紫花' },
      autumn: { state: 'evergreen', temp: 24, precipitation: 130, note: '叶杯储水持续' },
      winter: { state: 'evergreen', temp: 20, precipitation: 80, note: '附生树干常绿' },
    },
    description: '附生凤梨科代表，叶心杯状可储数升水。大西洋森林特有，里约山地雾林常见。',
  },

  // ----- 布宜诺斯艾利斯 Buenos Aires -----
  {
    id: 'greater-rhea',
    type: 'animal', animalClass: 'bird',
    name: '美洲鸵鸟', scientificName: 'Rhea americana',
    region: '布宜诺斯艾利斯·潘帕斯草原', continent: '南美洲',
    lat: -34.60, lng: -58.38, biome: 'temperate-grassland', baseTemp: 17, color: '#a8a29e',
    wikiTitle: 'Greater_rhea',
    seasons: {
      spring: { state: 'breeding', temp: 19, precipitation: 90, note: '雄鸟筑巢，多雌共窝' },
      summer: { state: 'breeding', temp: 25, precipitation: 100, note: '雄鸟孵蛋育雏' },
      autumn: { state: 'active', temp: 19, precipitation: 90, note: '幼鸟加入群体觅食' },
      winter: { state: 'active', temp: 11, precipitation: 60, note: '群集游荡越冬' },
    },
    description: '美洲最大鸟类，高1.5米不会飞。雄鸟独自孵蛋育雏，是潘帕斯草原标志性走禽。',
  },
  {
    id: 'ombu',
    type: 'plant',
    name: '银鳞荆', scientificName: 'Phytolacca dioica',
    region: '布宜诺斯艾利斯·潘帕斯草原', continent: '南美洲',
    lat: -34.60, lng: -58.38, biome: 'temperate-grassland', baseTemp: 17, color: '#22c55e',
    wikiTitle: 'Phytolacca_dioica',
    seasons: {
      spring: { state: 'sprouting', temp: 19, precipitation: 90, note: '雨季新叶萌发' },
      summer: { state: 'evergreen', temp: 25, precipitation: 100, note: '巨大树冠茂盛' },
      autumn: { state: 'fruiting', temp: 19, precipitation: 90, note: '浆果成熟鸟食' },
      winter: { state: 'evergreen', temp: 11, precipitation: 60, note: '半常绿，部分落叶' },
    },
    description: '"潘帕斯孤树"，草原上罕见的"乔木"，实为巨型草本。高隆基部支撑庞大树冠，是加乌乔人遮荫处。',
  },

  // ----- 利马 Lima -----
  {
    id: 'humboldt-penguin',
    type: 'animal', animalClass: 'bird',
    name: '洪堡企鹅', scientificName: 'Spheniscus humboldti',
    region: '利马·帕拉卡斯保护区', continent: '南美洲',
    lat: -12.05, lng: -77.04, biome: 'ocean', baseTemp: 19, color: '#1e293b',
    wikiTitle: 'Humboldt_penguin',
    seasons: {
      spring: { state: 'breeding', temp: 20, precipitation: 2, note: '海岸掘洞产卵' },
      summer: { state: 'breeding', temp: 22, precipitation: 1, note: '育雏，海中捕鳀鱼' },
      autumn: { state: 'migrating', temp: 19, precipitation: 2, note: '沿岸北迁觅食' },
      winter: { state: 'active', temp: 16, precipitation: 5, note: '寒冷海流活跃' },
    },
    description: '秘鲁寒流沿岸特有企鹅，干旱海岸繁殖。洪堡洋流滋养鳀鱼群是其食物来源。',
  },
  {
    id: 'capsicum-baccatum',
    type: 'plant',
    name: '秘鲁黄辣椒', scientificName: 'Capsicum baccatum',
    region: '利马·中央海岸山谷', continent: '南美洲',
    lat: -12.05, lng: -77.04, biome: 'desert', baseTemp: 19, color: '#facc15',
    wikiTitle: 'Capsicum_baccatum',
    seasons: {
      spring: { state: 'sprouting', temp: 20, precipitation: 2, note: '雾季灌溉萌发' },
      summer: { state: 'flowering', temp: 24, precipitation: 1, note: '白色花带绿斑开花' },
      autumn: { state: 'fruiting', temp: 20, precipitation: 2, note: '黄红果实成熟' },
      winter: { state: 'dormant', temp: 16, precipitation: 5, note: '冷凉半休眠' },
    },
    description: '秘鲁美食灵魂"aji amarillo"所属物种，安第斯原产数千年。利马沿海山谷灌溉种植。',
  },

  // ----- 波哥大 Bogotá -----
  {
    id: 'andean-condor',
    type: 'animal', animalClass: 'bird',
    name: '安第斯神鹰', scientificName: 'Vultur gryphus',
    region: '波哥大·安第斯山系', continent: '南美洲',
    lat: 4.71, lng: -74.07, biome: 'alpine', baseTemp: 13, color: '#1f2937',
    wikiTitle: 'Andean_condor',
    seasons: {
      spring: { state: 'breeding', temp: 14, precipitation: 110, note: '雨季岩崖筑巢' },
      summer: { state: 'breeding', temp: 14, precipitation: 90, note: '单卵孵化，亲鸟轮护' },
      autumn: { state: 'active', temp: 13, precipitation: 130, note: '雏鸟学飞， Thermal 翱翔' },
      winter: { state: 'active', temp: 12, precipitation: 140, note: '高空盘旋觅腐肉' },
    },
    description: '哥伦比亚国鸟，翼展3.2米最大飞鸟。安第斯神灵象征，波哥大高地是其北部栖息地。',
  },
  {
    id: 'frailejon',
    type: 'plant',
    name: '弗雷雷洪', scientificName: 'Espeletia',
    region: '波哥大·帕拉莫高地', continent: '南美洲',
    lat: 4.71, lng: -74.07, biome: 'alpine', baseTemp: 9, color: '#d4d4d8',
    wikiTitle: 'Espeletia',
    seasons: {
      spring: { state: 'evergreen', temp: 10, precipitation: 110, note: '雨季持续生长' },
      summer: { state: 'flowering', temp: 11, precipitation: 90, note: '黄色花盘顶端盛开' },
      autumn: { state: 'evergreen', temp: 9, precipitation: 130, note: '绒毛储水' },
      winter: { state: 'evergreen', temp: 8, precipitation: 140, note: '寒冷雨季缓慢生长' },
    },
    description: '安第斯帕拉莫高地标志性菊科植物，绒毛莲座叶保暖储水。波哥大东部Páramo生态系统特有。',
  },

  // ----- 圣地亚哥 Santiago -----
  {
    id: 'huemul',
    type: 'animal', animalClass: 'mammal',
    name: '智利马驼鹿', scientificName: 'Hippocamelus bisulcus',
    region: '圣地亚哥·安第斯山麓', continent: '南美洲',
    lat: -33.45, lng: -70.67, biome: 'alpine', baseTemp: 11, color: '#92400e',
    wikiTitle: 'South_Andean_huemul',
    seasons: {
      spring: { state: 'breeding', temp: 12, precipitation: 80, note: '融雪后下山产崽' },
      summer: { state: 'active', temp: 18, precipitation: 30, note: '高海拔林缘觅食' },
      autumn: { state: 'active', temp: 12, precipitation: 70, note: '下迁林间食嫩枝' },
      winter: { state: 'active', temp: 3, precipitation: 120, note: '雪线以下躲避风雪' },
    },
    description: '智利国兽，出现在国徽上。濒危小型鹿，安第斯温带森林特有，仅存1500头。',
  },
  {
    id: 'monkey-puzzle-tree',
    type: 'plant',
    name: '智利南洋杉', scientificName: 'Araucaria araucana',
    region: '圣地亚哥·安第斯山脉', continent: '南美洲',
    lat: -33.45, lng: -70.67, biome: 'temperate-forest', baseTemp: 11, color: '#166534',
    wikiTitle: 'Araucaria_araucana',
    seasons: {
      spring: { state: 'evergreen', temp: 12, precipitation: 80, note: '常绿，新球果形成' },
      summer: { state: 'evergreen', temp: 18, precipitation: 30, note: '干季常绿，硬叶耐旱' },
      autumn: { state: 'fruiting', temp: 12, precipitation: 70, note: '球果2年成熟' },
      winter: { state: 'evergreen', temp: 3, precipitation: 120, note: '雪覆常绿耐寒' },
    },
    description: '智利国树，活化石2亿年历史。盔甲状叶螺旋排列，传说连猴子都难爬而得名。',
  },

  // ----- 基多 Quito -----
  {
    id: 'spectacled-bear',
    type: 'animal', animalClass: 'mammal',
    name: '眼镜熊', scientificName: 'Tremarctos ornatus',
    region: '基多·皮钦查火山云雾林', continent: '南美洲',
    lat: -0.18, lng: -78.47, biome: 'alpine', baseTemp: 14, color: '#451a03',
    wikiTitle: 'Spectacled_bear',
    seasons: {
      spring: { state: 'active', temp: 15, precipitation: 130, note: '雨季采食凤梨' },
      summer: { state: 'breeding', temp: 16, precipitation: 100, note: '求偶期，雌熊筑巢' },
      autumn: { state: 'active', temp: 14, precipitation: 150, note: '食仙人掌与棕榈果' },
      winter: { state: 'active', temp: 13, precipitation: 160, note: '云雾林持续觅食' },
    },
    description: '南美唯一熊种，眼周白斑如眼镜。攀树高手，主要素食。基多云雾林是其重要栖息地。',
  },
  {
    id: 'puya-raimondii',
    type: 'plant',
    name: '安第斯帝王凤梨', scientificName: 'Puya raimondii',
    region: '基多·安第斯高原', continent: '南美洲',
    lat: -0.18, lng: -78.47, biome: 'alpine', baseTemp: 9, color: '#f0f9ff',
    wikiTitle: 'Puya_raimondii',
    seasons: {
      spring: { state: 'evergreen', temp: 10, precipitation: 130, note: '莲座叶持续生长' },
      summer: { state: 'evergreen', temp: 12, precipitation: 100, note: '高山干季，叶硬挺' },
      autumn: { state: 'flowering', temp: 10, precipitation: 150, note: '百年开花巨型花序' },
      winter: { state: 'evergreen', temp: 8, precipitation: 160, note: '雨季常绿' },
    },
    description: '世界最大凤梨科植物，花序高达10米含万朵花。生长近百年才开花，开花后死亡。',
  },

  // ----- 加拉帕戈斯 Galápagos -----
  {
    id: 'galapagos-tortoise',
    type: 'animal', animalClass: 'reptile',
    name: '加拉帕戈斯象龟', scientificName: 'Chelonoidis nigra',
    region: '加拉帕戈斯·圣克鲁斯岛', continent: '南美洲',
    lat: -0.74, lng: -90.32, biome: 'desert', baseTemp: 24, color: '#525252',
    wikiTitle: 'Galápagos_giant_tortoise',
    seasons: {
      spring: { state: 'breeding', temp: 25, precipitation: 50, note: '暖雨季前求偶' },
      summer: { state: 'breeding', temp: 27, precipitation: 80, note: '雨季产卵，挖巢30cm' },
      autumn: { state: 'active', temp: 24, precipitation: 20, note: '旱季食仙人掌储水' },
      winter: { state: 'active', temp: 22, precipitation: 10, note: '凉爽季迁移高地' },
    },
    description: '加拉帕戈斯命名者，重250公斤可活150年。达尔文演化论灵感来源，群岛亚种各异。',
  },
  {
    id: 'marine-iguana',
    type: 'animal', animalClass: 'reptile',
    name: '海鬣蜥', scientificName: 'Amblyrhynchus cristatus',
    region: '加拉帕戈斯·伊莎贝拉岛', continent: '南美洲',
    lat: -0.74, lng: -90.32, biome: 'ocean', baseTemp: 23, color: '#7f1d1d',
    wikiTitle: 'Marine_iguana',
    seasons: {
      spring: { state: 'breeding', temp: 25, precipitation: 50, note: '雄蜥色彩鲜艳求偶' },
      summer: { state: 'breeding', temp: 27, precipitation: 80, note: '雨季筑巢产卵' },
      autumn: { state: 'active', temp: 24, precipitation: 20, note: '海中食藻晒太阳' },
      winter: { state: 'active', temp: 22, precipitation: 10, note: '冷水海藻丰盛' },
    },
    description: '世界唯一海生蜥蜴，达尔文称为"黑暗小鬼"。冷血海中觅食藻类，喷盐排盐。',
  },

  // ============================================================
  // 大洋洲 Oceania
  // ============================================================

  // ----- 悉尼 Sydney -----
  {
    id: 'australian-white-ibis',
    type: 'animal', animalClass: 'bird',
    name: '澳洲白鹮', scientificName: 'Threskiornis molucca',
    region: '悉尼·皇家植物园', continent: '大洋洲',
    lat: -33.87, lng: 151.21, biome: 'wetland', baseTemp: 19, color: '#f1f5f9',
    wikiTitle: 'Australian_white_ibis',
    seasons: {
      spring: { state: 'breeding', temp: 20, precipitation: 100, note: '树上群巢育雏' },
      summer: { state: 'active', temp: 25, precipitation: 100, note: '公园觅食' },
      autumn: { state: 'active', temp: 21, precipitation: 90, note: '城市垃圾堆觅食' },
      winter: { state: 'active', temp: 13, precipitation: 70, note: '温和冬季持续活动' },
    },
    description: '"悉尼白鹮" nickname bin chicken，城市公园垃圾桶觅食闻名。从内陆迁徙至城市定居。',
  },
  {
    id: 'sydney-golden-wattle',
    type: 'plant',
    name: '悉尼金合欢', scientificName: 'Acacia longifolia',
    region: '悉尼·悉尼港国家公园', continent: '大洋洲',
    lat: -33.87, lng: 151.21, biome: 'temperate-forest', baseTemp: 19, color: '#facc15',
    wikiTitle: 'Acacia_longifolia',
    seasons: {
      spring: { state: 'flowering', temp: 20, precipitation: 100, note: '南半球春金黄花序' },
      summer: { state: 'fruiting', temp: 25, precipitation: 100, note: '荚果发育' },
      autumn: { state: 'evergreen', temp: 21, precipitation: 90, note: '常绿，叶状柄' },
      winter: { state: 'sprouting', temp: 13, precipitation: 70, note: '雨季前新芽' },
    },
    description: '澳洲国花金合欢属代表，悉尼港春季金黄绽放。9月1日是澳洲"金合欢日"。',
  },

  // ----- 墨尔本 Melbourne -----
  {
    id: 'laughing-kookaburra',
    type: 'animal', animalClass: 'bird',
    name: '笑翠鸟', scientificName: 'Dacelo novaeguineae',
    region: '墨尔本·丹德农山脉', continent: '大洋洲',
    lat: -37.81, lng: 145.35, biome: 'temperate-forest', baseTemp: 15, color: '#4d7c0f',
    wikiTitle: 'Laughing_kookaburra',
    seasons: {
      spring: { state: 'breeding', temp: 16, precipitation: 80, note: '南半球春，树洞筑巢' },
      summer: { state: 'breeding', temp: 22, precipitation: 60, note: '家族协作育雏' },
      autumn: { state: 'active', temp: 17, precipitation: 80, note: '捕食蛇蜥' },
      winter: { state: 'active', temp: 10, precipitation: 70, note: '温和冬持续鸣叫' },
    },
    description: '"澳洲丛林小丑"，鸣声如人狂笑回荡山谷。翠鸟科最大，捕蛇蜥甚至小型鸟。',
  },
  {
    id: 'blackwood-acacia',
    type: 'plant',
    name: '黑木金合欢', scientificName: 'Acacia melanoxylon',
    region: '墨尔本·丹德农山脉', continent: '大洋洲',
    lat: -37.81, lng: 145.35, biome: 'temperate-forest', baseTemp: 15, color: '#365314',
    wikiTitle: 'Acacia_melanoxylon',
    seasons: {
      spring: { state: 'flowering', temp: 16, precipitation: 80, note: '淡黄花球盛开' },
      summer: { state: 'fruiting', temp: 22, precipitation: 60, note: '荚果卷曲成熟' },
      autumn: { state: 'evergreen', temp: 17, precipitation: 80, note: '常绿，木材深色' },
      winter: { state: 'evergreen', temp: 10, precipitation: 70, note: '雨季常绿挺立' },
    },
    description: '澳洲顶级家具用材木，深棕色纹理。墨尔本丹德农雨林代表，叶状柄取代真叶。',
  },

  // ----- 奥克兰 Auckland -----
  {
    id: 'north-island-brown-kiwi',
    type: 'animal', animalClass: 'bird',
    name: '北岛褐几维鸟', scientificName: 'Apteryx mantelli',
    region: '奥克兰·怀塔克雷山脉', continent: '大洋洲',
    lat: -36.85, lng: 174.76, biome: 'temperate-forest', baseTemp: 15, color: '#78350f',
    wikiTitle: 'North_Island_brown_kiwi',
    seasons: {
      spring: { state: 'breeding', temp: 16, precipitation: 100, note: '南半球春，洞穴产巨蛋' },
      summer: { state: 'breeding', temp: 20, precipitation: 70, note: '雄鸟夜孵蛋75天' },
      autumn: { state: 'active', temp: 16, precipitation: 90, note: '雏鸟夜出食虫' },
      winter: { state: 'active', temp: 11, precipitation: 120, note: '温和冬夜行觅食' },
    },
    description: '新西兰国鸟，不会飞的夜行无翼鸟。蛋重占母体20%，鼻孔在喙尖嗅虫。奥克兰森林庇护所保护。',
  },
  {
    id: 'pohutukawa',
    type: 'plant',
    name: '新西兰圣诞树', scientificName: 'Metrosideros excelsa',
    region: '奥克兰·豪拉基湾', continent: '大洋洲',
    lat: -36.85, lng: 174.76, biome: 'temperate-forest', baseTemp: 15, color: '#dc2626',
    wikiTitle: 'Metrosideros_excelsa',
    seasons: {
      spring: { state: 'sprouting', temp: 16, precipitation: 100, note: '南半球春，新叶银白' },
      summer: { state: 'flowering', temp: 20, precipitation: 70, note: '12月鲜红绒球花盛开' },
      autumn: { state: 'evergreen', temp: 16, precipitation: 90, note: '常绿，海岸悬崖挺立' },
      winter: { state: 'evergreen', temp: 11, precipitation: 120, note: '温和冬常绿' },
    },
    description: '"新西兰圣诞树"，12月南半球夏季盛红花覆盖海岸悬崖。奥克兰豪拉基湾岛屿的标志。',
  },

  // ----- 惠灵顿 Wellington -----
  {
    id: 'kea',
    type: 'animal', animalClass: 'bird',
    name: '啄羊鹦鹉', scientificName: 'Nestor notabilis',
    region: '惠灵顿·南阿尔卑斯山', continent: '大洋洲',
    lat: -41.29, lng: 174.78, biome: 'alpine', baseTemp: 9, color: '#365314',
    wikiTitle: 'Kea',
    seasons: {
      spring: { state: 'breeding', temp: 10, precipitation: 120, note: '南半球春，岩缝筑巢' },
      summer: { state: 'active', temp: 15, precipitation: 100, note: '高山觅食浆果昆虫' },
      autumn: { state: 'active', temp: 10, precipitation: 130, note: '下迁山林觅食' },
      winter: { state: 'active', temp: 3, precipitation: 100, note: '雪地好奇接近人类' },
    },
    description: '"高山小丑"，唯一高山鹦鹉，智商极高好奇心强。撕车窗橡胶闻名，南岛标志性鸟类。',
  },
  {
    id: 'new-zealand-flax',
    type: 'plant',
    name: '新西兰亚麻', scientificName: 'Phormium tenax',
    region: '惠灵顿·海岸湿地', continent: '大洋洲',
    lat: -41.29, lng: 174.78, biome: 'wetland', baseTemp: 13, color: '#ca8a04',
    wikiTitle: 'Phormium_tenax',
    seasons: {
      spring: { state: 'sprouting', temp: 14, precipitation: 120, note: '南半球春，新叶丛生' },
      summer: { state: 'flowering', temp: 18, precipitation: 100, note: '红色花茎高耸，鸟媒花' },
      autumn: { state: 'fruiting', temp: 14, precipitation: 130, note: '蒴果成熟' },
      winter: { state: 'evergreen', temp: 9, precipitation: 100, note: '常绿剑叶挺立' },
    },
    description: '新西兰特有，毛利人"harakeke"编织材料。红色花蜜是图伊鸟等原生鸟类重要食物。',
  },

  // ----- 珀斯 Perth -----
  {
    id: 'quokka',
    type: 'animal', animalClass: 'mammal',
    name: '短尾矮袋鼠', scientificName: 'Setonix brachyurus',
    region: '珀斯·罗特内斯特岛', continent: '大洋洲',
    lat: -32.01, lng: 115.52, biome: 'mediterranean', baseTemp: 19, color: '#a16207',
    wikiTitle: 'Quokka',
    seasons: {
      spring: { state: 'breeding', temp: 20, precipitation: 60, note: '南半球春，产崽育幼' },
      summer: { state: 'active', temp: 25, precipitation: 15, note: '旱季耐饥，躲阴凉' },
      autumn: { state: 'active', temp: 20, precipitation: 50, note: '觅食灌丛嫩叶' },
      winter: { state: 'active', temp: 13, precipitation: 100, note: '雨季活跃育幼' },
    },
    description: '"世界最快乐的动物"，微笑面容闻名自拍。罗特内斯特岛特有，全球仅1万只。',
  },
  {
    id: 'kangaroo-paw',
    type: 'plant',
    name: '袋鼠爪', scientificName: 'Anigozanthos manglesii',
    region: '珀斯·西澳大利亚灌木林', continent: '大洋洲',
    lat: -31.95, lng: 115.86, biome: 'mediterranean', baseTemp: 19, color: '#dc2626',
    wikiTitle: 'Anigozanthos_manglesii',
    seasons: {
      spring: { state: 'flowering', temp: 20, precipitation: 60, note: '南半球春，红绿花茎' },
      summer: { state: 'dormant', temp: 25, precipitation: 15, note: '旱季地下茎休眠' },
      autumn: { state: 'sprouting', temp: 20, precipitation: 50, note: '雨季前新叶' },
      winter: { state: 'evergreen', temp: 13, precipitation: 100, note: '雨季叶丛生长' },
    },
    description: '西澳州花，花形如袋鼠前掌红绿相间。西澳西南生物多样性热点特有，鸟媒花。',
  },

  // ----- 布里斯班 Brisbane -----
  {
    id: 'common-wombat',
    type: 'animal', animalClass: 'mammal',
    name: '普通袋熊', scientificName: 'Vombatus ursinus',
    region: '布里斯班·拉明顿国家公园', continent: '大洋洲',
    lat: -28.00, lng: 153.13, biome: 'temperate-forest', baseTemp: 18, color: '#78350f',
    wikiTitle: 'Common_wombat',
    seasons: {
      spring: { state: 'breeding', temp: 19, precipitation: 90, note: '南半球春，育幼' },
      summer: { state: 'active', temp: 25, precipitation: 130, note: '夜间觅食草本' },
      autumn: { state: 'active', temp: 20, precipitation: 80, note: '挖掘深洞巢穴' },
      winter: { state: 'active', temp: 12, precipitation: 60, note: '凉爽季持续活动' },
    },
    description: '立方形粪便独此一家，标记领地岩石上。穴居有袋类，臀部硬板御敌。布里斯班周边雨林栖息。',
  },
  {
    id: 'macadamia',
    type: 'plant',
    name: '澳洲坚果', scientificName: 'Macadamia integrifolia',
    region: '布里斯班·昆士兰雨林', continent: '大洋洲',
    lat: -27.47, lng: 153.03, biome: 'tropical-rainforest', baseTemp: 21, color: '#a16207',
    wikiTitle: 'Macadamia_integrifolia',
    seasons: {
      spring: { state: 'flowering', temp: 22, precipitation: 100, note: '南半球春，花序下垂' },
      summer: { state: 'fruiting', temp: 26, precipitation: 160, note: '雨季坚果发育' },
      autumn: { state: 'fruiting', temp: 22, precipitation: 100, note: '坚果成熟落地' },
      winter: { state: 'evergreen', temp: 14, precipitation: 70, note: '常绿，叶片轮生' },
    },
    description: '澳洲唯一商业化本土果树，原产昆士兰东南雨林。布里斯班河谷是全球澳洲坚果发源地。',
  },

  // ----- 苏瓦 Suva (斐济) -----
  {
    id: 'fiji-crested-iguana',
    type: 'animal', animalClass: 'reptile',
    name: '斐济鬣蜥', scientificName: 'Brachylophus vitiensis',
    region: '斐济·苏瓦外围岛屿', continent: '大洋洲',
    lat: -18.14, lng: 178.44, biome: 'tropical-rainforest', baseTemp: 26, color: '#16a34a',
    wikiTitle: 'Fiji_crested_iguana',
    seasons: {
      spring: { state: 'breeding', temp: 27, precipitation: 250, note: '雨季掘洞产卵' },
      summer: { state: 'breeding', temp: 28, precipitation: 280, note: '孵化期，幼蜥上树' },
      autumn: { state: 'active', temp: 27, precipitation: 280, note: '树冠食叶花果' },
      winter: { state: 'active', temp: 24, precipitation: 200, note: '雨季持续树栖' },
    },
    description: '斐济南特有极度濒危绿鬣蜥，祖先可能从美洲漂洋过海演化。斐济文化象征，出现在邮票货币上。',
  },
  {
    id: 'coconut-palm-fiji',
    type: 'plant',
    name: '椰子树', scientificName: 'Cocos nucifera',
    region: '斐济·苏瓦海岸', continent: '大洋洲',
    lat: -18.14, lng: 178.44, biome: 'tropical-rainforest', baseTemp: 26, color: '#84cc16',
    wikiTitle: 'Cocos_nucifera',
    seasons: {
      spring: { state: 'flowering', temp: 27, precipitation: 250, note: '雨季花序盛开' },
      summer: { state: 'fruiting', temp: 28, precipitation: 280, note: '椰果全年持续成熟' },
      autumn: { state: 'fruiting', temp: 27, precipitation: 280, note: '果实成熟掉落' },
      winter: { state: 'evergreen', temp: 24, precipitation: 200, note: '雨季常绿挺立' },
    },
    description: '"生命之树"，太平洋岛屿文明支柱。斐济沿海标志性植物，全株可利用：水、肉、油、叶、干。',
  },

  // ============================================================
  // 极地 Polar Regions
  // ============================================================

  // ----- 朗伊尔城 Longyearbyen (斯瓦尔巴 Svalbard) -----
  {
    id: 'svalbard-reindeer',
    type: 'animal', animalClass: 'mammal',
    name: '斯瓦尔巴驯鹿', scientificName: 'Rangifer tarandus platyrhynchus',
    region: '朗伊尔城·斯瓦尔巴群岛', continent: '北极',
    lat: 78.22, lng: 15.65, biome: 'tundra', baseTemp: -6, color: '#a8a29e',
    wikiTitle: 'Svalbard_reindeer',
    seasons: {
      spring: { state: 'active', temp: -8, precipitation: 15, note: '极昼来临，融雪觅食' },
      summer: { state: 'breeding', temp: 6, precipitation: 25, note: '极昼产崽育幼' },
      autumn: { state: 'active', temp: -5, precipitation: 20, note: '暴食储备脂肪' },
      winter: { state: 'active', temp: -16, precipitation: 12, note: '极夜啃食苔藓地衣' },
    },
    description: '斯瓦尔巴特有亚种，最矮的驯鹿，短腿圆身。不迁徙全年留岛，全球最北的驯鹿种群。',
  },
  {
    id: 'arctic-poppy',
    type: 'plant',
    name: '北极罂粟', scientificName: 'Papaver radicatum',
    region: '朗伊尔城·斯瓦尔巴苔原', continent: '北极',
    lat: 78.22, lng: 15.65, biome: 'tundra', baseTemp: -6, color: '#facc15',
    wikiTitle: 'Papaver_radicatum',
    seasons: {
      spring: { state: 'dormant', temp: -8, precipitation: 15, note: '雪下休眠' },
      summer: { state: 'flowering', temp: 6, precipitation: 25, note: '极昼，金黄色花追日' },
      autumn: { state: 'fruiting', temp: -5, precipitation: 20, note: '蒴果散种' },
      winter: { state: 'dormant', temp: -16, precipitation: 12, note: '极夜深雪休眠' },
    },
    description: '北极圈最北的开花植物之一，花朵如向日葵般追日聚热。斯瓦尔巴苔原夏季金黄色点缀。',
  },

  // ----- 麦克默多 McMurdo (南极) -----
  {
    id: 'weddell-seal',
    type: 'animal', animalClass: 'mammal',
    name: '威德尔海豹', scientificName: 'Leptonychotes weddellii',
    region: '南极·麦克默多海峡', continent: '南极',
    lat: -77.85, lng: 166.67, biome: 'ocean', baseTemp: -15, color: '#374151',
    wikiTitle: 'Weddell_seal',
    seasons: {
      spring: { state: 'breeding', temp: -20, precipitation: 5, note: '南半球春，冰上产崽' },
      summer: { state: 'breeding', temp: -2, precipitation: 0, note: '极昼育幼，水下捕食' },
      autumn: { state: 'active', temp: -15, precipitation: 5, note: '冰缘持续活动' },
      winter: { state: 'active', temp: -30, precipitation: 3, note: '极夜冰下啃呼吸孔' },
    },
    description: '最南的哺乳动物，南极麦克默多常年栖息。啃咬冰维持呼吸孔，叫声奇幻如太空音效。',
  },
  {
    id: 'antarctic-hair-grass',
    type: 'plant',
    name: '南极发草', scientificName: 'Deschampsia antarctica',
    region: '南极·麦克默多干燥谷', continent: '南极',
    lat: -77.85, lng: 166.67, biome: 'tundra', baseTemp: -15, color: '#65a30d',
    wikiTitle: 'Deschampsia_antarctica',
    seasons: {
      spring: { state: 'dormant', temp: -20, precipitation: 5, note: '雪下休眠' },
      summer: { state: 'sprouting', temp: -2, precipitation: 0, note: '极昼短暂萌发' },
      autumn: { state: 'fruiting', temp: -15, precipitation: 5, note: '短促结实散播' },
      winter: { state: 'dormant', temp: -30, precipitation: 3, note: '极夜冰冻休眠' },
    },
    description: '南极洲仅有的两种开花植物之一，发状丛生。南极半岛及附近岛屿分布，全球最南的维管植物。',
  },

  // ----- 雷克雅未克 Reykjavík -----
  {
    id: 'atlantic-puffin',
    type: 'animal', animalClass: 'bird',
    name: '北极海鹦', scientificName: 'Fratercula arctica',
    region: '冰岛·雷克雅未克西群岛', continent: '北极',
    lat: 64.13, lng: -21.94, biome: 'ocean', baseTemp: 5, color: '#1f2937',
    wikiTitle: 'Atlantic_puffin',
    seasons: {
      spring: { state: 'breeding', temp: 5, precipitation: 70, note: '4月归岸，悬崖挖洞' },
      summer: { state: 'breeding', temp: 11, precipitation: 50, note: '育雏，喙挂沙鳗' },
      autumn: { state: 'migrating', temp: 7, precipitation: 80, note: '8月离岸远海越冬' },
      winter: { state: 'active', temp: 2, precipitation: 90, note: '海上生活，羽毛灰淡' },
    },
    description: '"海洋小丑"，彩色大喙三角形眼。冰岛西部岛屿是世界最大繁殖地，约100万对。',
  },
  {
    id: 'mountain-avens',
    type: 'plant',
    name: '八瓣仙女木', scientificName: 'Dryas octopetala',
    region: '冰岛·雷克雅未克周边高地', continent: '北极',
    lat: 64.13, lng: -21.94, biome: 'tundra', baseTemp: 4, color: '#fafafa',
    wikiTitle: 'Dryas_octopetala',
    seasons: {
      spring: { state: 'dormant', temp: 2, precipitation: 60, note: '融雪前休眠' },
      summer: { state: 'flowering', temp: 11, precipitation: 50, note: '极昼，白色八瓣花' },
      autumn: { state: 'fruiting', temp: 5, precipitation: 80, note: '羽毛状果柱散播' },
      winter: { state: 'dormant', temp: -3, precipitation: 90, note: '雪被下休眠' },
    },
    description: '冰岛国花，白色八瓣花如仙女裙。新仙女木期命名来源，是北极高山带标志植物。',
  },
]
