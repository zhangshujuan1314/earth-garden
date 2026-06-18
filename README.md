# 🌍 地球花园 Earth Garden

**交互式 3D 生物多样性图谱** — 在 3D 地球仪上探索数百种全球动植物，按季节、生物群落和物种类型自由浏览。

An interactive 3D biodiversity atlas — explore hundreds of plant and animal species from around the world on a rotating globe, filtered by season, biome, and species type.

---

## ✨ 功能 Features

- 🌐 **3D 地球仪** — 基于 NASA 卫星纹理的真实感地球，带大气辉光、云层和星空背景
- 🌿 **200+ 物种** — 覆盖全球 13 种生物群落的动植物，包含 GPS 坐标与季节性生命周期数据
- 🎨 **低多边形 3D 标记** — 树木、花卉、动物等不同形态的 low-poly 模型标记在地球表面
- 🌸 **四季系统** — 春夏秋冬切换，气候粒子效果（花粉/阳光/落叶/雪花），南北半球季节自动反转
- 🔍 **多维度筛选** — 按区域、气候、海拔、物种类型筛选，滑块调节地球/标记大小
- 🖼️ **物种详情面板** — 高清图片、科学分类、四季生长数据、文字描述
- 🌗 **南半球感知** — 南半球物种季节自动取反
- 📱 **响应式设计** — 适配桌面与移动端

---

## 🛠️ 技术栈 Tech Stack

| 层级 | 技术 |
|------|------|
| 构建工具 | Vite 7 |
| 语言 | TypeScript 5.9 |
| UI 框架 | React 19 |
| 3D 渲染 | Three.js + @react-three/fiber + @react-three/drei |
| 样式 | Tailwind CSS 3 + shadcn/ui (New York) |
| 图标 | Lucide React |
| 表单/校验 | React Hook Form + Zod |
| 图表 | Recharts |

---

## 🚀 快速开始 Quick Start

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

---

## 📁 项目结构 Project Structure

```
earth-garden/
├── src/
│   ├── main.tsx              # 应用入口
│   ├── App.tsx               # 根组件，全局状态管理
│   ├── App.css               # 全屏视口布局
│   ├── index.css             # Tailwind + CSS 变量
│   ├── types/
│   │   └── plant.ts          # 类型定义 (Species, Season, Biome...)
│   ├── data/
│   │   ├── index.ts          # 数据聚合 & 去重
│   │   ├── plants.ts         # ~100 种植物数据
│   │   ├── animals.ts        # ~40 种动物数据
│   │   ├── biomes.ts         # 13 种生物群落定义
│   │   ├── seasons.ts        # 四季配置
│   │   └── city-species-*.ts # 城市物种数据 (~200+)
│   ├── components/
│   │   ├── globe/
│   │   │   ├── GlobeScene.tsx      # 3D 场景总装
│   │   │   ├── EarthGlobe.tsx      # 地球球体 + 纹理
│   │   │   ├── PlantMarkers.tsx    # 物种 3D 标记
│   │   │   ├── PlantModel3D.tsx    # 低多边形模型
│   │   │   ├── ClimateParticles.tsx # 气候粒子
│   │   │   └── Starfield.tsx       # 星空背景
│   │   ├── ui/               # shadcn/ui 组件 (30+)
│   │   └── ui-custom/
│   │       ├── EarthControlBar.tsx # 主控制栏
│   │       ├── PlantInfoPanel.tsx  # 物种详情面板
│   │       ├── BiomeLegend.tsx     # 生物群落图例
│   │       ├── SeasonSwitcher.tsx  # 季节切换器
│   │       └── SpeciesImage.tsx    # 物种图片组件
│   ├── lib/
│   │   ├── earthTexture.ts   # 程序化地球纹理生成
│   │   ├── geo.ts            # 经纬度 → 3D 坐标转换
│   │   └── utils.ts          # 工具函数
│   └── hooks/
│       ├── useSpeciesImage.ts # 物种图片加载
│       └── use-mobile.ts      # 移动端检测
├── index.html                 # HTML 入口
├── package.json
├── vite.config.ts
├── tsconfig.json
└── tailwind.config.js
```

---

## 🎮 操作指南 Controls

| 操作 | 效果 |
|------|------|
| 🖱️ 拖拽 | 旋转地球 |
| 🖱️ 滚轮 | 缩放 |
| 🖱️ 悬停标记 | 预览物种卡片 |
| 🖱️ 点击标记 | 打开详情面板 |
| 🎚️ 控制栏 | 筛选、切换季节、调整参数 |

---

## 📝 数据来源

物种数据整理自公开的生态学文献和生物多样性数据库。经纬度坐标为近似值，用于展示物种的地理分布特征。

---

## 📄 License

MIT
