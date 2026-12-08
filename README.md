<p align="center"><img src="https://raw.githubusercontent.com/yuema4/dunhuang-stargazer/main/docs/images/logo.png" width="180" alt="敦煌寻星记 logo：星光、敦煌飘带与沙丘"></p>

# 敦煌寻星记 · Dunhuang Stargazer

**在星空与古代星图之间，认识中国传统二十八宿。**

[在线试玩](https://dunhuang-stargazer-lingxia.yuema418.chatgpt.site) · **简体中文** · [English](README.en.md)

一款中文观星学习小游戏，围绕敦煌星图、北斗辨北与二十八宿展开。跟随线索寻找星点，在变换视角的复习中辨认星群，再把发现收藏进观星手记。

> 中英文说明面向项目读者；游戏界面目前为中文。

## 游戏内容

| 章节 | 星宿 |
| --- | --- |
| 东方青龙 | 角、亢、氐、房、心、尾、箕 |
| 北方玄武 | 斗、牛、女、虚、危、室、壁 |
| 西方白虎 | 奎、娄、胃、昴、毕、觜、参 |
| 南方朱雀 | 井、鬼、柳、星、张、翼、轸 |

- **三十关**：二十八宿，加上“循斗辨北”和“古图寻踪”。
- **循序学习**：星点辨认、逐层提示、两轮变换视角复习和知识题。
- **观星手记**：收藏关卡发现，记录完成次数与独立辨认成绩。
- **自动保存**：完成关卡后保存在当前浏览器；不支持跨设备同步或关卡中途续玩，清除浏览器数据会丢失记录。
- **鼠标、触摸与键盘**：点击星点、拖动星空，也可使用 Tab 与回车选择目标。

## 游戏配图

上方为项目 logo（AI 生成的品牌插画，并非科学星图）。下图为“古图寻踪”使用的敦煌星图北极区文物图像，**不是游戏界面截图**。

<p align="center"><img src="https://raw.githubusercontent.com/yuema4/dunhuang-stargazer/main/docs/images/game-preview.png" width="900" alt="敦煌寻星记游戏界面预览"></p>

<p align="center"><img src="https://raw.githubusercontent.com/yuema4/dunhuang-stargazer/main/public/dunhuang-polar.jpg" width="640" alt="游戏使用的敦煌星图北极区文物图像"></p>

图像来自 [NASA APOD · The Dunhuang Star Atlas（2009-06-19）](https://apod.nasa.gov/apod/ap090619.html)。署名：J.-M. Bonnet-Bidaud、F. Praderie、S. Whitfield；英国图书馆藏 Or.8210/S.3326。

## 本地运行

需要 **Node.js ≥ 22.13** 和 **pnpm**。

```sh
git clone https://github.com/yuema4/dunhuang-stargazer.git
cd dunhuang-stargazer
pnpm install --frozen-lockfile
pnpm dev
```

在浏览器打开终端显示的本地地址。常用检查与构建命令：

```sh
node tests/game-flow.cjs
pnpm exec tsc --noEmit
pnpm build
```

技术栈为 React、TypeScript、vinext、Tailwind CSS。当前在线版本由 Sites 托管，GitHub 用于保存项目源码；本项目没有配置 GitHub Pages 自动部署。首次安装依赖需要联网。

## 项目结构

| 路径 | 用途 |
| --- | --- |
| `app/page.tsx` | 游戏界面与交互流程 |
| `app/globals.css` | 夜空主题与响应式样式 |
| `lib/lessons.ts` | 关卡、四象分组与学习内容 |
| `lib/progress.ts` | 进度保存、恢复与旧版记录兼容 |
| `public/data/mansions.json` | 新增二十三宿的教学星图数据 |
| `public/data/ATTRIBUTION.txt` | 星表来源、修改说明与许可 |
| `scripts/build-mansions.py` | 由外部星表重建教学数据，日常运行无需执行 |
| `tests/game-flow.cjs` | 三十关流程和存档逻辑测试 |
| `docs/images/logo.png` | 项目品牌配图 |
| `docs/images/game-preview.png` | 在线游戏界面预览 |

## 教学范围与资料许可

这是辨星入门游戏，不提供实时天象或敦煌古图星点的精确配准。各关卡独立缩放，背景星点为装饰。翼宿展示所用资料中可核对的十五颗主星，并非传统所述全部二十二颗。游戏成绩不代表户外观测熟练度。

新增星图参考 HYG v4.0 与 Stellarium 中国星官资料；衍生星表与连线的署名及 **CC BY-SA 4.0** 许可见[资料说明](public/data/ATTRIBUTION.txt)。文物图像适用其来源的权利说明。第三方素材许可不等同于整个项目的许可；本仓库尚未为原创代码指定开源许可证。
