# 敦煌寻星记

以敦煌星图和中国传统二十八宿为主题的中文观星学习小游戏。

[在线试玩](https://dunhuang-stargazer-lingxia.yuema418.chatgpt.site)

## 内容

- 东方青龙、北方玄武、西方白虎、南方朱雀，共二十八宿。
- 加上北斗入门与古图寻踪，共三十关。
- 引导辨认、两轮变换视角复习、知识题和观星手记。
- 完成关卡后自动保存在当前浏览器的 localStorage 中；目前不支持跨设备同步或关卡中途续玩。

## 本地运行

需要 Node.js 22.13 或更新版本及 pnpm。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

在浏览器打开终端显示的本地地址。

```sh
# 游戏流程检查
node tests/game-flow.cjs

# 类型检查
pnpm exec tsc --noEmit

# 构建
pnpm build
```

项目使用 React、TypeScript、vinext、Tailwind CSS，现有在线版本通过 Sites 托管。GitHub 仓库保存源码；上传源码本身不会自动启用 GitHub Pages。

## 主要文件

- `app/page.tsx`：游戏界面与交互。
- `lib/lessons.ts`：关卡、星宿分组与学习内容。
- `lib/progress.ts`：学习记录保存与恢复。
- `public/data/mansions.json`：新增二十三宿的教学星图数据。
- `scripts/build-mansions.py`：根据外部星表重建教学数据；日常运行无需重新生成。
- `tests/game-flow.cjs`：三十关流程及进度兼容性检查。

## 资料与使用范围

星图用于教学，不提供实时天象或敦煌古图星点的精确配准。各关卡独立缩放，背景星点为装饰。翼宿展示所用资料中可核对的十五颗主星，并非传统所述全部二十二颗。

新增星图数据参考 HYG 星表与 Stellarium 中国星官资料，来源、修改说明及 CC BY-SA 4.0 许可见 [数据署名](public/data/ATTRIBUTION.txt)。

敦煌星图图像来源：[NASA APOD，2009-06-19](https://apod.nasa.gov/apod/ap090619.html)。图像署名：J.-M. Bonnet-Bidaud、F. Praderie、S. Whitfield；英国图书馆藏 Or.8210/S.3326。第三方图像与数据按其各自许可使用；本仓库不另行授予第三方素材的权利。
