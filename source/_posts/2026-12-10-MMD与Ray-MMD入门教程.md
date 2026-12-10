---
title: "MMD 与 Ray-MMD 入门：安装、黑模排查与视频导出"
date: 2026-12-10
categories:
  - 环境配置
tags:
  - MMD
  - Ray-MMD
  - 3D 动画
  - Windows
description: 从 Windows 上的 MMD 和 MME 安装开始，整理贴图乱码、手持道具、Ray-MMD 黑模、灯光材质、导出和素材署名，并附视频时间点及资源直链。
---

这次跟着 Nyanko-Sama 的教程手搓了一段 MMD，成片放在文末。视频就十几秒，做起来还是要在模型、动作、灯光和导出之间来回切。我把几个容易卡住的地方记了下来，尤其是贴图发白和加了 Ray 之后角色变黑的问题。

跟做时一时找不到按钮，可以点步骤旁的时间跳回原片。Ray-MMD 的效果映射也对照了项目文档。 [原视频（2025 年 5 月 11 日）](https://www.youtube.com/watch?v=0kYx-wQg1P4)

<!-- more -->

## 一、先把 MMD 跑起来，再装 MME

1. 在 VPVP 的 `1.4 MikuMikuDance (64bitOS Ver)` 下载 MMD x64，完整解压到固定目录，例如 `D:\MMD\app`。先只启动 `MikuMikuDance.exe`。打不开时，按 VPVP 对 x64 版的说明检查 Visual C++ 2008、2010 x64 和旧版 DirectX 运行库。 [基础软件下载 0:08](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=8s) · [VPVP 下载与运行库说明](https://sites.google.com/view/vpvp/)
2. 关闭 MMD，把 x64 MME 包内的 `d3d9.dll`、`MMEffect.dll`、`MMHack.dll` 放到 `MikuMikuDance.exe` 同一目录。重新打开后，右上角出现 `MMEffect` 才算装好。菜单缺失时先核对两个程序的位数、三个 DLL 的位置，以及自己启动的是哪一份 MMD。 [MME 安装 1:27](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=87s)
3. 选一个角色和简单舞台试跑。先用较小的预览尺寸和少量特效，查看播放是否流畅，再加 Ray、阴影、反射和高分辨率。模型复杂度、输出尺寸和叠加效果都会影响速度，同一台电脑用不同工程测出来的帧率也会不同。 [硬件与预览 5:22](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=322s)

## 二、角色发白，先查贴图

模型、动作和场景可以从 BowlRoll 或模之屋找。下载前先看配布说明，记下作者、发布页和使用条件。压缩包有密码时，按配布者给的提示操作。針金 P 的目录页还提供了作者自己的 Google Drive 存放点，旧下载入口打不开时可以从该页进入。 [资源站 2:28](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=148s) · [針金 P 特效下载 4:51](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=291s) · [針金 P 的 FX 文件索引](https://hariganep.seesaa.net/article/201209article_1.html)

**角色刚载入就整片发白，优先检查贴图。** 从原压缩包完整解压，保留 `.pmx` 旁的 `tex`、`texture` 等目录及原始文件名。日文文件名一旦变成乱码，往往会和模型中记载的贴图路径对不上。遇到旧式日文 ZIP 时，用支持指定文件名编码的解压工具，选日文 Shift-JIS（Windows 代码页 932）重新解压，再看模型是否恢复。 [解压注意事项 3:55](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=235s)

## 三、导入动作和镜头，再绑手里的道具

- **模型与镜头各有选中对象。** 先载入角色 `.pmx` 或 `.pmd`，选中角色后导入人物动作 `.vmd`。导入镜头 `.vmd` 前切换到相机／灯光／附件模式。顺手检查动作是否与骨骼匹配，尤其是腿、手指和表情。需要音频时准备有使用许可的 WAV，再对齐音乐和动作的起点。 [MMD 界面 7:15](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=435s)
- **先做只含角色、动作和镜头的基础预览。** 检查动作会不会穿模、镜头会不会切掉脚或头、播放范围有没有多出一段。把这个阶段存成一个 `.pmm`，另存一份再加渲染效果。工程和引用的模型、贴图、特效一起保管，移动目录后记得重开一次确认路径。 [基础渲染 12:06](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=726s)
- **手持道具要绑定到会随动作移动的骨骼。** 对于 `.x` 扇子或麦克风，在附件操作区载入，选角色及右手腕、左手腕或模型提供的握持骨骼作为父级。调好局部位置、旋转和缩放，再点 `Register` 登记关键帧，至少播放到手腕转动的位置检验。如果手在动、麦克风还留在原地，就回头看选中的骨骼和关键帧。`.pmx` 道具走模型载入，带外部亲设定的道具可按其说明设置 `外部亲`（Outside Parent）。 [道具绑定 16:28](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=988s) · [Outside Parent 操作示例](https://learnmmd.com/http%3A/learnmmd.com/using-the-op-function-in-an-animation/)

## 四、Ray 一开，角色怎么黑了

第一次配置可以用一个角色和 Ray 自带天空盒。在相机／灯光／附件模式载入 `ray.x`，用模型方式载入 `ray_controller.pmx` 和天空盒 `.pmx`。按项目教程关闭 MMD 自带抗锯齿。打开 `MMEffect → Effect Mapping` 后，先确认参与渲染的角色和舞台在 `Main` 中分配了 `Main/main.fx`，再在 `EnvLightMap` 给天空盒分配同一目录里的环境光 `.fx`。例如使用 `Sky Hemisphere` 时，可给 `Sky with box.pmx` 配 `Sky with lighting.fx`。选完点 `Apply` 或 `OK`，看设定是否生效。 [Ray 渲染 20:27](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=1227s) · [Ray-MMD 入门文档](https://github.com/ray-cast/ray-mmd/wiki/basic-tutorial) · [Sky Hemisphere 文件目录](https://github.com/ray-cast/ray-mmd/tree/1.5.2/Skybox/Sky%20Hemisphere)

### 人物变黑时，先看影响范围

1. **加 Ray 后角色和舞台都很暗。** 查 `ray.x` 是否载入、`Main` 有没有漏分配，再看 `EnvLightMap` 中天空盒对应的环境光文件。先让一个角色在简单环境下恢复亮度，再加场景和滤镜。 [第一次黑模演示 21:43](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=1303s)
2. **只有一个角色或几块材质变黑。** 在 `MaterialMap` 展开该模型的材质子集，检查黑掉的头发、皮肤或衣服有没有分到错误的效果。可以先切回 Ray 自带的标准材质作对照。一个模型持续发黑时，模型的漫反射颜色和贴图也是排查项。Ray-MMD 的 Issue #37 记录了只在环境色上设了颜色的模型案例。 [Ray-MMD Issue #37](https://github.com/ray-cast/ray-mmd/issues/37)
3. **保存或重开后显示异常。** 另存 `.pmm` 后重新载入，检查 `Main`、`EnvLightMap` 和 `MaterialMap` 里的对象、子材质、效果文件路径与勾选状态。视频后段演示了工程保存和展开 `Effect Mapping` 核对材质。对比原工程和副本的预览，有助于确认问题出在路径、映射，还是某一项材质。 [第二处黑模演示 31:34](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=1894s)

### 场景、打光和材质按镜头调整

先用一个主光把脸、眼睛和动作照清楚，再按镜头补环境光、轮廓光或局部光。调灯时用最终机位对照，尤其要看脸是否过暗、浅色衣服是否过曝。鸣潮、原神等模型的脸、头发、衣服和金属饰品可以分别试材质。片中提到的 Toon 材质适合从卡通明暗分层试起，Ray 用的 `Toon_Shader` 在材质映射里调，`PAToon` 则按自己的配布说明另开工程试效果。 [场景与打光 33:05](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=1985s) · [游戏模型材质 38:12](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=2292s)

特效留到最后，一次加一个。想增强接触阴影可以试 SvSSAO，想让指定部位发光可以试 AutoLuminous4。柔光、运动模糊和锐化每次只改一项，用同一帧对照，这样容易发现哪项效果让画面变糊、发白或掉帧。 [特效与滤镜 38:56](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=2336s)

## 五、先导出几秒，最后再渲完整片

1. **在 MMD 里校对输出尺寸、帧率和起止帧。** 挑几秒动作和节拍都明显的片段试导。看看音画有没有对齐、文件有多大，顺便确认剪辑软件能打开。如果用 Ut Video 输出无损 AVI，把它当剪辑中间文件，先确认编辑器能解码，并预留磁盘空间。
2. **在剪辑软件里输出分享用 MP4。** 以横屏 SDR 视频为例，可以从 1920×1080、H.264 视频、AAC 音频起步，帧率跟渲染素材一致。片中使用的是剪映入口。成片导出后，从开头、高潮和结尾各抽一段检查音画同步、画面比例及黑帧。 [剪辑与导出 41:54](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=2514s) · [YouTube 上传编码建议](https://support.google.com/youtube/answer/1722171?hl=zh-Hans)
3. **发布前写好借物表。** 把模型、舞台、动作、镜头、道具、特效和音乐的名称、作者、原发布页整理进简介，并逐项核对署名、改模、二次分发、商用和平台限制。鸣潮、原神等角色模型按拿到的那一份配布说明处理。想用原片的 BGM，先看しゃろう在官方视频简介给出的下载及使用条款。 [上传注意事项 43:23](https://www.youtube.com/watch?v=0kYx-wQg1P4&t=2603s) · [しゃろう《3:03 PM》官方视频](https://www.youtube.com/watch?v=xxpg9_2on3I)

## 资源直达

以下为各站点的落地页。BowlRoll 的条目页和文件下载是两步，下载时以页面显示的登录、密码和配布要求为准。

### 软件、素材站和辅助工具

- **MMD、MME、Ray-MMD** — [VPVP 的 MikuMikuDance](https://sites.google.com/view/vpvp/) · [MikuMikuEffect x64 v0.37](https://bowlroll.net/file/35013) · [Ray-MMD 仓库](https://github.com/ray-cast/ray-mmd) · [Ray-MMD Releases](https://github.com/ray-cast/ray-mmd/releases)。
- **解压与无损编码** — [WinRAR 繁中站](https://rar.tw/) · [Ut Video Codec Suite（原视频的 VideoHelp 链接）](https://www.videohelp.com/software/Ut-Video-Codec-Suite) · [Ut Video 作者发布页](https://github.com/umezawatakeshi/utvideo/releases)。
- **素材站** — [BowlRoll](https://bowlroll.net/) · [模之屋](https://www.aplaybox.com/)。
- **繁中界面** — 原视频称作「中文翻译插件」，原帖实际提供 MMD v9.32 x64 社区繁中版。 [巴哈姆特发布帖](https://forum.gamer.com.tw/C.php?bsn=60610&snA=88)。
- **图像编辑与剪辑** — Pixlr 原来的繁中路径 `/tw/` 返回 404，现可从官方编辑器进入。 [Pixlr Editor](https://pixlr.com/editor/) · [剪映](https://www.capcut.cn/) · [SubEasy 字幕工具](https://www.subeasy.ai/workspace)。
- **4kdownload.to** — 原视频提到的第三方 WAV 工具，适用于有下载及使用许可的音频。 [YouTube to WAV 页面](https://4kdownload.to/en7W/youtube-wav-downloader)。

### MME 特效、滤镜和材质

- **阴影和空气效果** — [SvSSAO](https://bowlroll.net/file/317532) · [空中に漂う埃](https://bowlroll.net/file/274418) · [針金 P 的 FX 索引](https://hariganep.seesaa.net/article/201209article_1.html)。
- **运动模糊和叠加** — [Motion Blur（原视频所列的 ROGUGAMA 转载页）](https://www.deviantart.com/rogugama/art/Motion-Blur-MMD-effect-dl-844255552) · [msPowerOverlay](https://bowlroll.net/file/210895)。
- **柔光、发光、锐化与调色** — [Diffusion7](https://bowlroll.net/file/312179) · [AutoLuminous4](https://bowlroll.net/file/312178) · [msUnsharp](https://bowlroll.net/file/210891) · [BREAK THE COLOR（glam 在 BowlRoll 的发布页）](https://bowlroll.net/file/223962)。原视频中的 `BREAK THE COLOR` 地址只到 NicoNico 静画目录，这里提供同名效果的作者配布页。
- **卡通材质与作者主页** — [Ray Toon_Shader Material](https://bowlroll.net/file/151160) · [PAToon](https://bowlroll.net/file/104601) · [战物语](https://bowlroll.net/user/286896) · [CherryBlossom](https://bowlroll.net/user/641522/files)。

## 总结

能正常播放了，就先存一份 `.pmm`，再用副本试 Ray。灯光和特效一项项加，哪一步出了问题，还能打开原工程对照。下载素材时顺手记下作者和配布页，到了写借物表的时候也省得从头找。

以后想在 Blender 里继续做，可以先从扩展库装 MMD Tools，导入 `.pmx` 或 `.pmd` 模型，再给角色载入 `.vmd` 动作。灯光、材质和最终渲染都可以在 Blender 里重新做。 [Blender 扩展库 · MMD Tools](https://extensions.blender.org/add-ons/mmd-tools/)

## 我做的成片

最后放一下这次做的 16 秒视频。 [在 B 站观看《Claude结算视频》](https://www.bilibili.com/video/BV1NkCJztEqq/)

<div class="post-video">

{% video https://www.bilibili.com/video/BV1NkCJztEqq/ %}

</div>
