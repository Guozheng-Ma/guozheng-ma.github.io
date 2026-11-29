# Guozheng Ma · Personal research journal

## 2026-11-29 · Deep Reinforcement Learning

- 用户确认将原 Online Learning from Experience 方向标题改为 **Deep Reinforcement Learning**，副标题为 **How agents learn from experience, and how to make that learning scale.**
- 通过原 MDX 的 `title` 与 `tldr` 统一首页、Blog 方向入口、详情页及分享元数据；保留 `/notes/online-learning-from-experience/`、正文、日期、配图、顺序与交互。

## 2026-11-25 · Scope correction: Blog only

- 用户明确纠正：借鉴仅限 Blog 的阅读形式，首页及其他页面恢复原结构；颜色与字体方案可独立保留。本条覆盖上一次整站改版说明，历史条目不代表继续扩大范围的授权。
- 恢复 `5fd2dc4` 的首页图文选择、默认 Spotlight 立体论文卡片、导航、头像形状、间距、Publications 与 About 布局；全站宽度与圆角恢复原值。
- 保留 Inter／Source Serif 4 字体和暖白／蓝色配色；主页简介恢复原无衬线角色。Blog 列表与文章阅读样式分别限制在 `.blog-index` 和 `.journal-article`，正文栏独立为 720px。
- 所有正文、作者、原风格插画与 URL 保留。更新及验证结果见交付记录；后续 Blog 请求不应改变其他页面架构。


## 2026-11-25 · Research editorial redesign

- 用户授权根据参考研究博客重新组织整站。当前规范见 [editorial-system.md](docs/editorial-system.md)，本条覆盖历史字体、首页切换预览、默认立体卡片及旧阅读版式规定。
- Inter 用于标题／界面，Source Serif 4 用于长正文与说明；暖白 `#fcfcfb`、品牌蓝 `#2b718f`，标准宽度 1040px、阅读栏 720px。保留浅色、暗色、跟随系统及原细线插画。
- 首页三项研究方向静态并列；六篇 Selected Publications 默认平面列表，保留可选 3D。Blog 文章展示已有摘要、作者、日期和阅读时长；至少三个 H2 时自动提供目录。保留所有正文、作者顺序、事实、资源及旧 URL。
- 支持键盘、移动布局、减少动态效果和打印；扩展 MDX 宽图、来源链接与按需展开的细节组件。34 页构建及站内页面、图片、字体与锚点检查通过；浏览器已核对桌面、320px 窄屏、浅暗主题、论文筛选与可选 3D 切换。发布状态见交付记录。


## 2026-11-19 · 卡片发表信息改为单行

- 按用户截图要求，卡片最上行左侧组合会议名称与年份（如 ICML 2025），右侧显示现有标签。Spotlight／Oral 保持原金色与百分比，Position paper 保持中性色，无标签时不保留空第二行。
- 发表信息整体高度改为单行 26px；标签保留原 13px 字号，会议／年份各自字号及论文标题桌面 22px、手机 19px 保持。六篇论文、默认 Spotlight、交互与原内容保持。
- 34 页构建通过；桌面截图已核对，320px 窄屏六张卡片的发表信息均单行、不截断，无页面横向溢出。沿用已授权的现有主页发布流程，验证与发布记录见 `preview/publication-header-row-2026-11-19/`。未确认字体／配色草稿继续保留在维护工作区。

## 2026-11-19 · Selected Publications 仅展示中稿论文

- 首页栏目及辅助技术标签改为 Selected Publications，计数文案为 6 publications。保留原第一作者／共一且署名第一的条件，并仅纳入 accepted 或 published 的论文。
- 六篇为 NeurIPS 2026 Offline Priors、ICML 2026 Residual、ICML 2025 Sparsity、IJCV 2025 Survey、ICLR 2024 Plasticity、NeurIPS 2023 Augmentation。首页移除 REAP、Module Scaling 预印本及 ACE 技术报告卡片；原内容、完整论文集和 Agentic 介绍保留。
- 默认仍为 ICML 2026 Spotlight，位置为 02 / 06；六张卡片维持 30° 展开角度。论文标题按后续要求再减小 1px：桌面 22px、手机 19px，其他版式和会议信息层级保持。
- 34 页构建通过；浏览器验证默认条目、第六篇到第一篇循环及 390px 手机标题两至三行、无横向溢出。沿用用户已授权的现有 GitHub Pages 提交与发布流程，原字体／配色草稿不纳入本次版本。预览、截图及最终发布记录位于 `preview/selected-publications-2026-11-19/`。

## 2026-11-17 · 首页论文立体卡片

- 用户已确认本地预览并要求“提交一版本”。本次创建本地 Git 提交；参考副本、静态镜像与 ZIP 继续保留已发布版，未执行 push 或部署。维护目录另有待确认字体／蓝白配色试稿，不能混入本次提交。
- 首页精选为 6 篇第一作者、2 篇共一且署名第一的论文，以及 ACE-CaP-0 技术报告；ACE 明确展示团队及 Core contributors，不改称共同第一作者。完整论文集、正式题名、作者顺序和链接保留，REAP Paper 继续为空地址占位。
- 立体舞台最大 1280px，正文保持 1100px；默认居中 ICML 2026 Spotlight 工作，支持拖动、横向滑动、按钮、方向键、随机选择和列表视图。无脚本保留列表，减少动态效果时默认列表。
- 首页题名仅将 Reinforcement Learning 缩写为 RL，桌面 23px、手机 20px，保留完整题名的悬停提示与可访问名称；已验证桌面与 390px 手机九张标题均不超过三行。
- 会议／期刊名称桌面 18px、手机 17px，加粗使用主文字色，年份右对齐；荣誉与类型位于发表来源下方，Spotlight／Oral 为金色，Position paper 为中性色；作者角色移至作者名单上方。
- 这次用户要求覆盖下方历史首页横向图文卡片、限制动画与舞台宽度的规定；其他页面和视觉试稿保持原范围。核心文件为 SelectedPublications.astro、publication-ring.css 与 scripts/publication-ring.ts。

## 2026-11-16 · Position 配图明确 Online with Offline

- 用户认为 position paper 的导航场景与文章不搭，进一步明确“体现 online with offline”并要求“不要出现文字的情况下清晰展示”。最终以离线知识输入与持续在线交互闭环为主体。
- 首页改用无文字 `research-priors-v2` 浅暗 PNG／WebP：左侧历史数据卡片和预训练模型向学习者提供先验；右侧学习者通过动作与反馈两条箭头同环境持续交互。配色、细墨线与纸感沿用既有插画。
- 依据原文 Figure 1 与先验分类。这是范式的编辑插画，不宣称特定硬件实验、统一最优算法或精确诊断机制。不画成离线训练后直接部署的单向流水线。
- 原 priors 资源保留，其他三篇精选配图、所有文章内容和真实论文图保持。沿用本次会话已明确授权的现有网站发布流程，继续保留未发布字体／配色试稿。

## 2026-11-16 · REAP 首页插画统一

- 用户补充：首页展示仍须与既有 Selected Research 保持相同风格的插画。REAP 首页改用 `research-reap` 浅暗 PNG／WebP，通过现有 ThemeImage 切换。
- 插画以纸质经验档案、固定槽位的回放托盘和小型机械夹爪表现高回报经验获得更多回放；沿用细墨线、纸感、低饱和颜色。卡片数量仅作示意，不宣称固定成功配额、整轨迹采样或真实硬件实验。
- 列表与详情保留真实 Figure 1，旧裁切资源仍保留。论文标题、作者、First author／Preprint 和空 Paper 入口保持；原三篇插画不改。

## 2026-11-16 · REAP Preprint 首页置首

- 用户提供 From Discovery to Mastery 稿件，明确按 Preprint 展示、放在首页，Paper 链接先留空；本人确认第一作者，并用截图确认六人作者顺序。
- 新条目 `preprint-2026-reap` 排在 Selected Research 第一项，原三篇保留，共四篇。作者为 Guozheng Ma、Qi Zhao、Lu Li、Zilin Wang、Pierre-Luc Bacon、Dacheng Tao，不加共一标记。
- 首页使用原文 Figure 1 左侧完整机制面板，列表／详情使用完整 Figure 1；不宣称会议录用或已公开 arXiv。`links.pdf: ""` 显示不可点击的 Paper 占位，未来填 URL 即恢复链接。
- 按既有直接发布流程实施；维护目录尚未确认的字体／配色试稿继续保留，不随此次更新发布。

## 2026-11-15 · 稀疏论文配图与首页状态精简

- 用户认可 Selected Research 前两张具体插画，要求重绘第三张，不删除论文条目。第三图改用平放的权重矩阵技术纸卡，以小型密集矩阵和更宽的稀疏矩阵表达容量扩展与固定非零权重，移除原立式框架／圆球连线构图。
- 采用 `research-sparsity-v2` 浅暗 PNG／WebP；前两张、Blog、论文内容和真实论文图保持。旧第三图资源继续保留。
- 用户明确：首页只去掉 Accepted、Published 等发表状态；作者角色、Spotlight／Oral、Position paper 与会议年份保留。完整论文列表和详情继续显示发表状态。
- 沿用已授权的直接发布流程，保持未发布的字体／配色试稿。

## 2026-11-15 · Selected Research 具体场景插画

- 用户要求重画首页 Selected Research 的三张图，与上方 Blog 的细墨线、纸感和低饱和配色协调，并明确强调“更加具体一点，不要这么抽象”。使用能辨认的物件与场景，不再沿用粗线框图或抽象曲面。
- 三张分别说明先验与现场经验失配后的选择性依赖、残差动作的局部价值区分、以及更大网络中的固定稀疏连接。具体场景是论文机制的编辑插画，不冒充真实实验、硬件或新的算法。
- 仅首页缩略图改用 `research-priors`、`research-residual`、`research-sparsity` 的浅暗 PNG／WebP；保留 240×160 桌面、200×133 平板和手机隐藏缩略图的既有布局。论文列表和详情中的真实论文图、所有内容及 Blog 配图保持。
- 用户已授权完成后直接推送上线。继续保留维护目录中尚未确认的字体／配色试稿；本轮仍在隔离发布目录实施。

## 2026-11-15 · 按用户附图微调学习动力学

- 用户明确选中附图中的立体学习地形，要求“在这个风格下微调”。以该图为编辑目标，保留曲面轮廓、视角、淡紫纸感、曲面网格和构图，不更换主体。
- 微调集中在平台更新点逐渐挤近、外围辅助框线淡化，以及狭谷褶皱和轨迹的轻微对比提升；不增加文字、坐标轴、流程图或新的物件。
- 本轮只更新 Learning Dynamics and Pathologies 插画。机器人图、经验学习图、三项标题与全部内容保留；学习地形仍是优化机制的概念插画，不是论文实测图。
- 采用 `learning-dynamics-v3` 浅暗 PNG／WebP，旧资产继续保留。用户已授权直接发布；未确认的字体／配色试稿仍只在本地保留。

## 2026-11-15 · 经验与学习动力学配图修订

- 用户认为 Agentic Robot Learning 图的风格和主题表达准确，要求保留；另两张原图语义不清。用户确认：Experience 表达“尝试 → 反馈 → 改进并积累”，Dynamics 表达“学习受阻、能力退化与恢复”。
- Experience 改用失败构造、改进连接、跨任务复用和实验笔记，避免被误读为路径规划。Dynamics 采用概念学习轨迹与同一个模型的响应快照，避免被误读为网络生长或绕开物理障碍。
- 第一张图、方向名称与全部文章内容保持不变。另两套插画继续采用细墨线、纸感、低饱和配色；新版采用 `-v2` 文件名，浅暗 PNG 与 WebP 一同保留，旧资产 URL 继续有效。
- 继续沿用用户已授权的直接上线流程；维护目录中尚未确认的字体与配色试稿仍仅在本地保留。

## 2026-11-15 · 三项研究方向与主题插画

- 用户确认首页三项依次为 **Agentic Robot Learning、Online Learning from Experience、Learning Dynamics and Pathologies**，授权更新标题、简介、配图并直接推送上线。继续使用现有 Blog 区域和交互，不改变整体布局。
- Agentic 强调智能体主动组织机器人技能获取，选择示范、仿真或真实尝试；Online 强调新经验参与后续改进，不限定 RL 或每步参数更新；Dynamics 强调可塑性、优化、干扰、学习瓶颈与扩展性，不擅自宣称普遍理论结论。
- 三套新插画保留细墨线、淡色几何和纸感，分别表现物理技能获取、经验反馈与路线修订、学习瓶颈与恢复。PNG 源图和 1200×800 WebP 浅暗版一同保留。
- 新增两篇方向介绍，Agentic 沿用 `/notes/agentic-policy/`；原三篇论文笔记及配图、全部论文和 URL 保留。`cover.art` 只为方向介绍指定新图，原颜色映射不改变。
- 本轮基于已发布版本隔离实施。维护目录中另有未确认的蓝白配色／字体试稿，应保留在本地，不能随这次内容发布一并上线。

## 2026-11-13 · Agentic 配图重画

- 用户要求 Agentic Robot Learning 配图与既有 Blog 插画协调，并明确要求直接推送上线。使用无文字的抽象墨线插画：低饱和蓝色、细构造线、淡色几何面、纸纹与充分留白，表现探索轨迹逐渐形成可复用结构。
- 浅暗主题采用同构图的 `agentic-policy.webp` / `agentic-policy-dark.webp`，PNG 源图一同保存。旧 SVG 仅为保留既有资源 URL，不再用于页面或分享图。

## 2026-11-13 · Agentic Robot Learning 与线上发布

- 用户最终确认方向名为 **Agentic Robot Learning**。首页 Blog 顺序为 **Agentic Robot Learning、Why sparsify RL networks?、Keeping visual RL able to learn**，桌面默认选中第一项，手机同序。
- 替换原首页的 **Learning from a different view**（数据增强文章）；原文章正文和 URL 保留在完整 Blog 中。新介绍沿用 `/notes/agentic-policy/` URL。
- 方向围绕自主经验获取、策略改进与可复用技能积累。以 ACE-CaP-0 为代表作，按项目公开信息注明 Guozheng Ma 为 core contributor；不擅自改称共同一作，不归因具体模块。
- 用户已明确授权“也在线更新”：本轮允许提交并发布到现有 GitHub Pages 网站，覆盖下文历史轮次仅本地交付、不提交不推送的限制。继续保留副本、归档和既有内容。

## 2026-11-07 · Role、Area 与选择性的研究主线

- 主分类拆为作者 Role、Area、Research Themes，保留发表 Status 辅助筛选。Area 为 Core ML、LLMs、Embodied AI、Computer Vision；每篇至少一个领域，必要时允许有依据的交叉领域。
- Research Themes 仅体现用户最关心的六条主线，按用户指定名称与顺序：**RL Post-Training、Scalable RL、Plasticity Loss、Exploration、Efficiency、Generalization**。不得为覆盖全部论文额外增设主题或强行归类。`themes` 可以为空；无 Theme 的论文仍在 All 和对应 Area/Role/Status 下完整显示，不加 Uncategorized 标签。
- 主题归属以核心贡献为依据。Scalable RL 限于 RL 的扩展，不含一般 CV 优化；RL Post-Training 需要已有模型/策略的强化适配依据；Efficiency 需明确的计算或样本效率贡献，不泛化到全部工作。
- 筛选采用 Area × Theme × Role × Status 交集，保留每维数量、清空、空结果、键盘操作与 URL 历史；旧 `topic` 参数映射至最相关的新筛选，详情 URL 不变。
- 全部 22 篇论文、配图、完整作者、贡献和发表状态、首页三篇精选保持。仅更新分类和浏览界面，继续本地交付，由用户上传。

## 2026-11-06 · 完整论文集与作者贡献

- 用户已授权将 Google Scholar 当前全部 22 篇独立研究收录，不能只保留第一作者论文；同一研究的预印本、正式版与改题版本合并为一个条目。正式会议／期刊记录优先于 Scholar 沿用的预印日期和旧作者名单，保留核对依据。
- 论文分为 `published`（已有正式出版记录）、`accepted`（已确认录用，尚无正式出版记录）、`preprint`（预印本）；workshop 必须明确标明，不作为主会发表。每篇同时保留研究主题。
- 贡献角色为 `first`、`co-first`、`coauthor`。共同一作只依据原文明确的等贡献说明，不将作者位置靠前、通讯作者星号或邮箱脚注当作共一。作者名使用完整原排序；本人始终强调，等贡献标记与说明统一显示。
- 第一作者及共同第一作者论文采用低饱和品牌色背景／细强调线和明确文字标签。普通合作论文使用中性面板；荣誉仍单独使用琥珀色。颜色不能作为唯一识别方式。
- Publications 同时支持主题、发表状态和第一／共同第一作者筛选，采用交集语义，带结果数、清空筛选和无结果状态；URL、刷新、前进后退与无脚本阅读保持可用。
- 主题在原分类上扩展语言与推理、智能体与机器人、3D 视觉；原 `scaling-sparsity` URL 参数继续有效，显示名称为 Scaling & optimization。
- 新研究尽可能提供真实论文图，无法可靠取得时使用完整文本布局，不以生成插画冒充论文图。现有 6 篇 URL 和首页 3 篇精选保持稳定。
- 本轮继续只完成本地工作、验证、同步和归档，由用户上传，不自动 commit、push 或发布。

本文件是当前设计与实施规范，更新于 2026-11-07。用户已授权本轮完整重设计；旧文档中的 24px 标题上限、serif 必须斜体、分阶段等待审批及自动提交约定已被本轮要求覆盖。[早期架构](docs/01-architecture.md)与[早期实施指南](docs/02-implementation-guide.md)仅作历史参考。最新用户指令优先。

## 2026-11-05 本轮更新

- 用户已授权统一 Blog / Post 文案：导航、首页栏目和列表标题使用 `Blog`，入口使用 `All Posts`、`Read Post`，关联和后续文章使用 `Related post`、`More posts`。保留既有 `/notes/` URL 与内部 notes 内容集合，避免旧链接失效。
- Publications 列表增加按研究主题的轻量单选标签筛选，允许每篇论文归属多个主题；支持结果数量、键盘操作、链接状态与前进后退，无 JavaScript 时仍可阅读全部论文。这条明确覆盖下文旧版“不增加筛选控件”的约定。
- Publications 列表每篇展示来源明确的真实论文结果图或方法图，完整保留图例和坐标，不使用装饰插画替代数据图；支持查看大图，手机也显示。暗色主题保留论文原图颜色，图片置于纸白画布。这条覆盖旧版列表不展示图片的约定。
- 首页 Selected Research 继续使用原机制图与现有布局。个人资料、文章正文、完整作者及论文荣誉保持准确。
- 本轮只完成本地实现、验证、同步和归档，由用户自行上传；不自动 commit、push 或发布。


## 定位与内容层级

网站是一份清晰、简洁、有个人声音的思想与研究杂志。用内容选择、文字层级、留白和适量圆角面板组织内容，减少密集分隔线。

- 首页先呈现两段有资料依据的个人介绍与联系入口，随后是完整座右铭、3 篇研究笔记和 3 篇精选论文。不显示大号 slogan，保留仅供辅助技术读取的 H1「Guozheng Ma」。座右铭放在简介与联系入口后、Blog 前，18px 常规字重斜体、次级文字色、居中，桌面一行、手机自然换行。
- 手机宽度不超过 680px 时隐藏首页头像，先读简介；平板第一段与 140px 头像并排，研究段占满整行。手机社交入口保持两列。
- 桌面宽度大于 960px 时，首页头像相对两段正文垂直居中，并在正文右侧剩余区域水平居中；联系入口独立放在下一行。手机和平板沿用简化布局。
- 首页 Blog 在宽度至少 1100px、支持精细指针与 hover 且无触屏的电脑上采用左图右侧三条选择。原生按钮用于选择预览，独立的 `Read Post` 链接打开选中文章；不能把选择和导航混为一次操作。
- 鼠标停留 120ms 后选择，点击或 Enter／Space 立即选择；Tab 只移动焦点、不改变选择。图片容器保持尺寸，淡入淡出为 160ms，尊重减少动态效果设置。手机与 iPad 使用三个静态直接链接；手机缩略图与标题并排、摘要跨整行，平板静态图文左右排列。无脚本时保留静态阅读入口。
- 首页 `Selected Research` 展示三个独立横向卡片，依次为 `neurips-2026-offline-priors`、`icml-2026-residual`、`icml-2025-sparsity`，分别保留 position track、spotlight、oral 的真实信息。卡片使用 24px 圆角；桌面机制缩略图为 240×160px，平板为 200×133px。宽度不超过 680px 时隐藏科研缩略图，优先完整标题与快速阅读。
- 首页论文卡片显示完整作者列表，保留原排序、贡献标记及本人姓名强调，不缩写成不完整名单。会议与真实荣誉形成清楚的视觉层级；position track 与获奖／入选荣誉准确区分，不添加未经核实的标签。
- 仅首页论文卡片将展示标题中的 `Reinforcement Learning` 缩写为 `RL`；第一篇桌面标题为 23px，其余为 24px。首页不显示论文摘要；完整作者和资源入口保留。论文列表、详情及内容数据继续使用完整正式标题与原描述，不改变 240px 桌面缩略图或网站宽度。
- 论文元信息统一由 `PublicationMeta` 渲染：会议桌面 17px、手机 16px；真实荣誉为 15px 半粗体、低饱和琥珀色、4×9px 内边距与 6px 圆角。Position track 使用中性 15px 类型文字；详情完整会议名与年份以中点分隔。论文列表桌面与平板元信息列宽 176px。
- Blog 列表：图文关系清楚，标题和摘要能独立说明主题；详情页专注阅读。
- Publications 列表：按年份排序，配合研究主题标签筛选和真实论文缩略图，不使用通用主题插画。
- About：保留个人介绍、教育经历、历史动态、奖励、报告和学术服务。首页不堆放这些履历信息。
- 不使用装饰性眉题，不显示阅读时长；同一页面不为同一内容重复放置通用插图。

## 排版与外观

- 标题使用本地 Source Serif 4 正体；正文与界面使用用户已授权的本地 Source Sans 3。导航和主要文字入口桌面为 17px／500、手机为 16px／500；资源、社交和页脚邮箱为 17px／500。论文作者为 16px／400，本人姓名为 600。正文与辅助文字保留既有阅读层级；斜体只用于确有语义的强调。
- 阅读正文 17–18px，首页紧凑笔记摘要 16–16.5px；辅助信息 14–15px。用清楚的层级和合理行宽支持扫读与长文阅读，不把辅助文字缩成难读的小字。
- Blog 列表条目标题在桌面／平板／手机分别为 28／26／23px，论文条目标题桌面为 24px、手机为 23px。列表页主标题在 36–48px 间响应；论文详情标题为 30–40px、行高 1.22；Blog 详情保留桌面 48px，手机在 32–34px 间连续变化。
- 宽度至少 1100px 时，首页和 About 的简介段落两端对齐，末行左对齐并允许英文自动断词；学校名称禁止断词。较窄屏幕保持左对齐。
- 浅色页面底色 `#fafaf8`、面板 `#f1f0eb`；暗色页面底色 `#191919`、面板 `#242522`。暗色保持温暖、可读，避免纯黑与大面积高亮插图的强烈反差。
- 移除页头、章节和列表之间的装饰分隔线，用间距与面板建立层级。Blog、内容目录和履历面板采用 24px 圆角，内部选中条目采用 16px 圆角。
- `More About Me`、`All Posts`、`All Publications` 和 `Read Post` 使用透明、无边框的原生文字链接，附 16px 同色右箭头；hover 时文字加下划线，点击高度至少 44px，键盘焦点清楚。用户已批准这四处重新使用箭头，覆盖此前去箭头约定；404 等其他按钮与功能性返回左箭头保留。
- Email、Google Scholar、GitHub、Twitter 使用统一 SVG 加可见文字。图标继承 `currentColor`，不单独进入焦点或辅助技术阅读顺序；保持既有地址，Twitter 使用 X 轮廓但不改链接。
- 论文资源入口使用 `PublicationResourceIcon` 的统一 18px SVG 图标与 17px、500 字重的 Source Sans 3 文字；详情页同样使用 `Paper` 标签。图标继承 `currentColor`、作为装饰隐藏，不增加重复焦点；保留原有地址、链接语义和可访问名称。
- 线性图标统一采用 24px 网格与 2px 笔画、显示为 18px；实心社交图标显示为 16px、两侧各留 1px，主题图标采用 18px／2px。图标配合清楚的文字标签，不增加单独焦点。
- 首页和 About 的三所学校名称旁使用 22px 单色校徽，通过 `SchoolLink` 与 `currentColor` 统一显示。标志来自旧站原图：NTU 保留原 SVG 路径，清华和湖南大学为嵌入旧位图的 SVG alpha 蒙版，不称为纯矢量；旧 `public/assets/` 文件保持不变。
- 保留浅色、暗色、跟随系统三态及已保存偏好。系统暗色下仍应能手动选择浅色；存储不可用时页面继续可用。
- 使用已有浅色／暗色头像与主题插画；图像服务于当前内容，不用重复图片填充列表。主题颜色继续对应紫色稀疏与扩展、青色可塑性与适应、珊瑚色数据与泛化；琥珀色仅作荣誉提示。
- 首页 Research 使用重新整理的原生内联 SVG 机制示意图，明确三种研究机制，沿用现有主题变量，与浅色／暗色／跟随系统保持一致。示意图帮助解释主题，不呈现实验结果；不改动真实论文和个人资料。
- 机制图标签桌面为 14px／500；宽度不超过 960px 时 SVG 内字号设为 17px，在 200px 缩略图中实际约为 14.2px，保持平板可读性。
- 品牌使用精修的原生 SVG 马头，统一页头标志与 favicon 轮廓；浅色主题为 `#2b718f`，暗色主题为 `#a8ccdf`。页头与 SVG favicon 随自动／手动主题切换，并在刷新后保持偏好；保留多尺寸 ICO 与 Apple touch icon 兼容资源。
- 仅保留 Blog 切图所需的轻量淡入淡出，不增加其他装饰动画、渐变、光晕或阴影；不用模板，不引入新依赖。功能反馈与键盘焦点必须清楚。
- 手机布局与桌面同样可读，导航、主题切换和长标题不能造成横向溢出。

## 内容真实性与兼容性

- 姓名显示为 Guozheng Ma，不在页面添加中文姓名。
- 个人信息、论文、作者顺序、贡献标记和荣誉以原主页与已核查来源为准，见 [内容来源](docs/content-sources.md)。不编造经历、实验、研究结论、日期或奖项。
- 真实座右铭为 “Greatness cannot be planned, so I play with joyful explorations!”；保留其个人声音。
- 笔记是基于论文的新写作，不伪装为历史日记或新的实验报告。艺术插画不充当实验图。
- 保留已有论文和笔记 URL、`public/assets/` 与 `public/files/` 的旧资源路径，以及原主页的 Bio、Publications、Awards、Talks、Services 锚点。
- 404 页面保留 `noindex`，不生成指向不存在路径的 canonical。

## 技术与工作目录

- Astro 6.x + TypeScript strict；Blog 文章为 MDX，Publications 为 Markdown，个人资料与动态使用现有数据文件。
- Content layer 配置在 `src/content.config.ts`，使用 `glob` loader 和 `entry.id`。
- Tailwind v4 + `@tailwindcss/vite`；颜色与排版统一维护在 `src/styles/`，沿用现有语义变量。
- 保留 sitemap、`remark-math`、`rehype-katex` 与本地字体；用户本轮已授权新增 Source Sans 3，覆盖此前不新增字体的约定。字体位于 `public/fonts/source-sans-3-variable.woff2`，Adobe 官方 SIL OFL 1.1 许可证位于 `public/fonts/SOURCE-SANS-LICENSE.md`，两者一同提交与归档。不新增框架或构建依赖。
- 发布和后续维护目录：`/Users/mgz/Workspace/Homepage-old/homepage-repo`。参考副本是 `/Users/mgz/Workspace/Homepage/guozheng-site`；先完成并验证发布目录，再按实际改动同步。
- 使用现有 GitHub Pages 仓库与 `.github/workflows/deploy.yml`：Node.js 22、`npm ci`、`npm run build`、发布 `dist/`。网址为 `https://guozheng-ma.github.io`，不新建其他托管。

## 本轮交付

本轮完成本地实现、预览与必要验证，不自动 commit 或 push。独立工作可以持续推进，无需重复旧阶段审批。检查构建、内部链接、图片、移动端、明暗主题及键盘操作；只报告实际执行的验证结果。

更新现有 [交付记录](docs/DELIVERY.md)与[上传说明](docs/UPLOAD.md)。同步副本和重新打包前确认参考目录没有新增用户改动；源码归档应包含当前工作区，不使用仍指向旧版本的 `git archive HEAD`。保留所有备份与旧资料。

既有圆角导航采用 Anthropic Research 胶囊导航与 Stripe Newsroom 明确文字入口的思路，参考链接见交付记录，不复制页面或品牌资产。
