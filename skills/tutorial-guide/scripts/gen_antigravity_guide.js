const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  ImageRun, AlignmentType, LevelFormat, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageBreak, Footer, PageNumber,
} = require("docx");
const fs = require("fs");
const path = require("path");

const TOPIC = "Google-Antigravity";
const DISPLAY_TOPIC = "Google Antigravity";
const DATE = "2026-11-29";
const AUTHOR = "程序员AI破局指南";
const ASSETS = path.resolve(__dirname, "../assets");
const OUTPUT_DIR = resolveOutputDir();

// Google Antigravity 定制品牌主题（基于 Google Blue #1A73E8 + Gemini Violet #7C3AED 派生）
const C = {
  primary: "0F4C9C",
  accent: "1A73E8",
  accent2: "7C3AED",
  lightBg: "E8F0FE",
  headerBg: "0F4C9C",
  coverBg: "0F4C9C",
  coverSub: "8AB4F8",
  strip: "1A73E8",
  mutedText: "475569",
  white: "FFFFFF",
  black: "1E293B",
  borderLight: "CBD5E1",
  rowAlt: "F8FAFC",
};

const sources = [
  "Google Antigravity 官网与下载页：https://antigravity.google 与 https://antigravity.google/download",
  "Google Antigravity 官方文档索引：https://antigravity.google/llms.txt",
  "Getting Started 与模型选型（Gemini 4）：https://antigravity.google/docs/getting-started.md",
  "Antigravity CLI 文档与参考：https://antigravity.google/docs/cli/reference.md",
  "权限与终端沙箱规范：https://antigravity.google/docs/permissions.md 与 https://antigravity.google/docs/sandbox.md",
  "自定义系统文档：Skills / Rules / Hooks / Plugins / MCP / Sidecars（antigravity.google/docs/）",
  "Antigravity Python SDK：https://github.com/google-antigravity/antigravity-sdk-python",
];

const chapters = [
  {
    title: "第一章  认识 Google Antigravity：四大形态与核心理念",
    intro: "刚接触 Google Antigravity 时，很多人第一反应是问：“它到底是个 IDE、桌面软件还是命令行工具？”答案是——它把同一套 Agent 引擎装进了四个入口，按你的工作方式随时切换。",
    sections: [
      {
        title: "1.1  从“补全工具”到“Agent 平台”：为什么要有四个入口",
        body: [
          "传统 AI 编程插件只活在编辑器侧边栏里，写完几行补全就结束了。Google Antigravity 的定位是 AI-First 开发平台：核心不是聊天框，而是能读代码、改文件、跑终端命令、查网页、操作浏览器、调用 MCP 工具并拆分子任务的自主 Agent 引擎。",
          "开发者的真实工作从来不局限在单一窗口里。写业务代码时你在 IDE 里盯 diff；同时跑三个重构任务时你想要一个独立总控台；连 SSH 服务器排查问题时你只有终端；做自动化流水线时你需要用代码直接调度 Agent。Antigravity 因此拆出四大交互形态，底层共享同一套账号认证、权限引擎与自定义体系（Rules、Skills、Hooks、MCP、Plugins）。"
        ],
        list: [
          "统一认证层：在桌面端、IDE 或 CLI 任一入口登录 Google 账号后，本机共享凭据，无需反复授权",
          "统一自定义层：项目里的 `.agents/` 和全局 `~/.gemini/config/` 在各端自动生效",
          "统一安全层：终端沙箱与 `Deny > Ask > Allow` 权限引擎贯穿所有交互形态"
        ],
        codeLang: "text",
        code: [
          "Google Antigravity 平台架构（自上而下）",
          "├── 交互入口层：Antigravity 2.0 (App) | Antigravity IDE | Antigravity CLI (agy) | Python SDK",
          "├── 编排能力层：Slash Commands | Subagents | Artifacts | Browser | Scheduled Tasks",
          "├── 定制扩展层：Rules (AGENTS.md) | Skills (SKILL.md) | Hooks | MCP | Plugins | Sidecars",
          "└── 安全底座层：Terminal Sandbox | Permission Engine (Deny > Ask > Allow) | Unified Auth"
        ],
        note: "💡小贴士：把 Antigravity 理解成“一套 Agent 操作系统 + 四个前端壳子”，后面的配置路径、权限规则和技能体系就能瞬间串起来。",
        pitfall: "常见误区是把 Antigravity 2.0 和 Antigravity IDE 当成新旧替代关系。官方文档明确说明两者长期共存：IDE 适合边写边改的沉浸式编码，Antigravity 2.0 适合并行调度多个本地 Agent 任务。"
      },
      {
        title: "1.2  怎么选入口：Antigravity 2.0、IDE、CLI 与 Python SDK 对比",
        body: [
          "新手上手最容易在入口选择上纠结。如果选错形态，体验会打折扣——比如在纯命令行环境硬装桌面端，或者想并行看五个任务产物却挤在编辑器的窄侧边栏里。",
          "下面这张表按常见场景给出直接选型建议，建议先选定一个主入口跑熟，再按需配合其他形态。"
        ],
        table: {
          headers: ["形态", "载体", "最适合的场景", "典型能力"],
          rows: [
            ["Antigravity 2.0", "Electron 桌面应用", "多项目并行管理、长任务监控、定时任务", "独立对话画布、定时任务、Artifacts/变更文件辅助面板"],
            ["Antigravity IDE", "基于 VS Code 的独立 IDE", "日常写代码、局部重构、边看 diff 边修报错", "Antigravity Tab、Inline Command、Code Lenses、Visual Diff"],
            ["Antigravity CLI (agy)", "Go 编写的终端 TUI", "纯键盘流、SSH 远程服务器、CI 脚本集成", "无头模式 `-p`、会话续接 `-c`、分支实验 `/fork`"],
            ["Python SDK", "PyPI `google-antigravity`", "自动化脚本、测试套件、业务流水线集成", "异步 `Agent` 上下文、流式 `thoughts` 与 `tool_calls`"]
          ]
        },
        note: "✅最佳实践：官方文档建议根据任务形态混用——日常写业务开 Antigravity IDE，同时推进多条研究或重构线开 Antigravity 2.0，轻量脚本和远程排查直接敲 `agy`。",
        pitfall: "另一个常见困惑是“装了 CLI 是不是就能直接调 Python SDK”。答案是否定的：Python SDK 通过 `pip install google-antigravity` 单独安装，其 PyPI wheel 内置了平台对应的运行时二进制。"
      }
    ]
  },
  {
    title: "第二章  安装、登录与第一次启动",
    intro: "装完 CLI 敲 `agy` 却提示 `command not found`，或者在 SSH 服务器上卡在浏览器登录环节——这类初始化问题占了新手前十分钟的大多数卡点。先把安装路径和认证机制理清，后面会顺很多。",
    sections: [
      {
        title: "2.1  下载桌面端 / IDE 与安装 CLI (`agy`)",
        body: [
          "桌面端与 IDE 的官方获取入口是官网主页 https://antigravity.google 与官方下载页 https://antigravity.google/download 。进入下载页后，可以分别找到 **Antigravity 2.0（独立桌面 App）** 和 **Antigravity IDE（独立代码编辑器）** 的 macOS、Windows、Linux 安装包。",
          "如果平时更习惯留在原有编辑器里，不想切换整个开发环境，也可以直接安装 **Antigravity IDE Extensions**，把侧边栏 Agent 与行内 diff 能力接入现有的 VS Code、JetBrains、Visual Studio、Android Studio 或 Xcode。",
          "如果你习惯从终端切入，安装 Antigravity CLI (`agy`) 只需要一条官方脚本命令。macOS 和 Linux 默认会把可执行文件写入 `~/.local/bin/agy`，安装后自带 `agy update` 自更新能力。"
        ],
        orderedList: [
          "需要桌面总控台或独立编辑器：打开 https://antigravity.google/download ，分别按系统下载 Antigravity 2.0 或 Antigravity IDE 安装包",
          "需要命令行工作流：根据操作系统执行下方对应的 CLI 安装命令",
          "安装完 CLI 后重新打开终端，运行 `agy --help` 确认命令已就绪，看到子命令列表说明安装成功"
        ],
        codeLang: "bash",
        code: [
          "# 官方下载入口（桌面端 Antigravity 2.0 / Antigravity IDE）",
          "# 官网主页：https://antigravity.google",
          "# 下载中心：https://antigravity.google/download",
          "",
          "# macOS / Linux 安装 Antigravity CLI",
          "curl -fsSL https://antigravity.google/cli/install.sh | bash",
          "",
          "# Windows (PowerShell)",
          "irm https://antigravity.google/cli/install.ps1 | iex",
          "",
          "# 验证安装与查看更新",
          "agy --help",
          "agy update"
        ],
        note: "💡小贴士：升级到 2.0 后，Antigravity 把“桌面 Agent 总控端（2.0）”和“代码编辑器（IDE）”拆成了两个独立应用。如果自动更新后发现原来的代码编辑界面不见了，并不是 IDE 下架了，去 https://antigravity.google/download 单独下载安装 Antigravity IDE 即可，两者可共存并共享登录态。",
        pitfall: "CLI 安装后的高频报错是直接在当前终端敲 `agy` 报 `zsh: command not found: agy`。安装脚本不会刷新已经打开的 shell 进程，需要新开终端或检查 `~/.zshrc` / `~/.bashrc` 是否包含 `export PATH=\"$HOME/.local/bin:$PATH\"`。"
      },
      {
        title: "2.2  统一账号认证与 SSH / 企业环境登录",
        body: [
          "首次运行 `agy` 或打开 Antigravity 2.0 时，系统会引导你完成 Google 账号 OAuth 授权，支持个人 Google 账号，也支持 Google Cloud / Gemini Enterprise 企业账号。",
          "完成登录后，凭据会写入系统密钥链（macOS Keychain / Linux Keyring），并在本机所有 Antigravity 入口之间共享。如果在无桌面的远程 SSH 服务器上运行 `agy`，CLI 会自动检测无头环境，把认证 URL 打印到终端，复制到本地浏览器完成授权即可。"
        ],
        codeLang: "bash",
        code: [
          "# 进入项目目录并首次启动，按提示完成 OAuth 登录",
          "cd your-project",
          "agy",
          "",
          "# 企业 Google Cloud 账号环境（如需同步 gcloud 与 ADC 凭据）",
          "gcloud auth login",
          "gcloud auth application-default login",
          "",
          "# 退出当前登录并清理系统密钥链凭据（在 agy 会话内输入）",
          "/logout"
        ],
        note: "✅最佳实践：使用企业 Google Cloud 账号时，确保终端里 `gcloud auth login` 的账号与 Antigravity 登录账号一致，并核对当前项目 ID 与计费项目匹配，可避免状态栏反复出现账号警告。",
        pitfall: "常见报错是 `You must be logged in to both the Google Cloud CLI and ADC` 或卡在 `Setting up your account` 循环。触发原因通常是浏览器拦截了第三方 OAuth 回调 Cookie，或 `gcloud` 未在 `PATH` 中；换用已登录目标账号的 Chrome 窗口完成跳转并补齐 ADC 登录即可恢复。"
      }
    ]
  },
  {
    title: "第三章  Gemini 4 模型家族与选型指南",
    intro: "打开 Antigravity 的模型下拉框，看到 Carbon、Neon、Argon、Hydrogen 一排元素名，很多用惯了 Flash / Pro 命名的开发者会愣一下：到底该选哪一个？搞懂这套新命名规则和双模型编排，速度和额度都能省下一大截。",
    sections: [
      {
        title: "3.1  从 Flash / Pro 到元素命名：Carbon、Neon、Argon、Hydrogen 怎么选",
        body: [
          "从 Gemini 4 世代开始，Google DeepMind 把过去粗粒度的 Flash / Pro 命名升级为按推理深度、速度与定位细分的**元素名系列**（Carbon、Neon、Argon、Hydrogen）。在 Antigravity 里，这一代主力模型共享 **1M（100 万）Token 统一上下文窗口**，并原生内置搜索、代码执行和函数调用能力。",
          "不同元素对应不同的速度、思考档位和适用场景，按任务复杂度选型比一直死磕单一模型顺手得多。"
        ],
        table: {
          headers: ["模型名称", "定位与特点", "速度 / 支持思考档位", "套餐覆盖与典型场景"],
          rows: [
            ["Gemini 4 Carbon", "最上位旗舰深度推理模型，擅长严密验证闭环与长周期复杂任务", "Deliberate / Low · Medium(默认) · High", "Google AI Pro / Ultra；适合系统架构设计、安全审计、高难度排障"],
            ["Gemini 4 Neon", "均衡中上位主力模型，强指令遵循与中途纠偏适应力（Steerability）", "Moderate / Low · Medium · High(默认) · Extra", "Google AI Pro / Ultra；适合仓库级跨文件重构、多步功能开发、复杂文档分析"],
            ["Gemini 4 Argon", "面向真实软件工程与深度知识工作的大规模工作流前沿模型", "均衡高阶推理（按环境配置）", "Google AI Pro / Ultra 等部分方案；适合大型工程与科研/知识型综合任务"],
            ["Gemini 4 Hydrogen", "轻量高速主力模型，低延迟高性价比", "Fast / Minimal(默认) · Low · Medium · High · Extra", "Free / Google AI Plus 默认开放；适合日常编码、快速单测、轻量高频 Agent 执行"]
          ]
        },
        codeLang: "text",
        code: [
          "# 日常模型选型速查口诀",
          "日常小改 / 补单测 / 查报错  -> Gemini 4 Hydrogen（最快，免费/基础套餐可用）",
          "常规功能开发 / 跨文件重构   -> Gemini 4 Neon（默认 High，速度与质量最均衡）",
          "核心架构设计 / 疑难根因定位 -> Gemini 4 Carbon（深度思考，减少返工）"
        ],
        note: "💡小贴士：在 Antigravity 2.0 底部输入栏或 Settings > Model Selection 可随时切换模型；CLI 里可以直接通过 `agy --model <model-name>` 按单次任务覆盖默认模型。",
        pitfall: "常见误区是不分场景全程拉满最高档旗舰模型（比如改个按钮文案也开 Carbon High）。结果不仅响应慢、等待时间拉长，还会过快消耗高阶模型额度；简单改动切到 Hydrogen 或 Neon 能显著提升整体节奏。"
      },
      {
        title: "3.2  思考档位（Thinking Levels）与 Orchestrator 双模型编排",
        body: [
          "除了选模型本身，Gemini 4 还支持在同款模型上细调**思考档位（Thinking Levels）**——从最低延迟的 `Minimal` / `Low`，到常规 `Medium` / `High`，再到深度推演的 `Extra`（CLI 中可对应高阶深度参数）。任务简单时调低档位减少思考 Token 消耗，遇到复杂边界逻辑时再拉高档位换取更稳的推理。",
          "更有意思的是 Antigravity 原生提供的 **Orchestrator（双模型编排）**模式：把一次复杂任务拆成“规划”和“执行”两个角色——由高推理模型充当 **Planner（规划模型）** 通读代码并拆出步骤，再由高速模型充当 **Executor（执行模型）** 负责具体改文件、跑构建和执行测试。"
        ],
        list: [
          "Google AI Pro / Ultra 用户：可在 `Settings > Models > Orchestrator Settings` 自由组合 Planner 与 Executor（如 Neon / Carbon 负责规划，Hydrogen 负责执行），并分别为两者设置独立思考档位",
          "Gemini Enterprise 企业环境：默认固定采用 `Gemini 4 Carbon (High)`（规划）× `Gemini 4 Hydrogen (High)`（执行）的混合架构，兼顾架构严谨度与执行速度",
          "配额友好策略：规划阶段用强推理把路走对，执行阶段用高速模型批量改文件跑测试，比单一大模型从头跑到尾更省时间与配额"
        ],
        codeLang: "text",
        code: [
          "# Orchestrator 典型双模型协作流",
          "用户提出需求",
          "  ├─▶ Planner (如 Gemini 4 Carbon / Neon High)",
          "  │     └─ 阅读相关代码 -> 梳理边界条件 -> 生成分步实施计划",
          "  └─▶ Executor (如 Gemini 4 Hydrogen High)",
          "        └─ 按计划逐个编辑文件 -> 运行构建与单测 -> 汇报结果"
        ],
        note: "✅最佳实践：当你处理涉及 5 个以上文件的新功能或重构时，开启 Orchestrator 编排（或者先用 Neon/Carbon 跑 `/plan`，执行阶段切 Hydrogen）往往是体验和额度消耗的黄金平衡点。",
        pitfall: "在团队或企业账号环境下，如果发现 `Orchestrator Settings` 无法自定义切换，不是软件故障——Gemini Enterprise 策略默认锁定了 Carbon × Hydrogen 组合，需要联系管理员确认企业策略配置。"
      }
    ]
  },
  {
    title: "第四章  快速入门：跑通你的第一个 Agent 任务",
    intro: "打开 Antigravity 后如果只把它当普通问答框，问一句“帮我看看这个项目”，Agent 往往要花好几轮猜你的意图。掌握“给清楚目标 + `@` 精准喂上下文 + `/` 调工作流”三板斧，第一次任务就能稳稳落地。",
    sections: [
      {
        title: "4.1  在 Antigravity 2.0 和 CLI 中发起第一次对话",
        body: [
          "进入你的代码仓库目录后启动 `agy`（或在 Antigravity 2.0 左侧栏点击 Projects 打开该仓库，再点 New Conversation）。首次执行复杂改动时，推荐先让 Agent 只做规划再动手。",
          "一条好用的新手首轮指令只需要包含三件事：背景目标、约束边界、验收标准。比如下面这个最小实战任务：让 Agent 审查一个模块并补齐单元测试。"
        ],
        codeLang: "text",
        code: [
          "# 推荐的首轮任务写法（目标 + 范围 + 验收标准）",
          "先阅读 @src/utils/date.ts ，列出边界条件漏洞，不要直接改代码。",
          "等我确认清单后，再补写对应的单元测试并运行测试命令验证全部通过。"
        ],
        list: [
          "清晰的目标：先排查边界条件，再补测试",
          "明确的停顿点：“不要直接改代码，等我确认”避免 Agent 一口气改乱十个文件",
          "可验证的结果：必须运行测试命令并全部通过才算完成"
        ],
        note: "💡小贴士：在 CLI 中结束会话可以用 `/exit`、`/quit` 或连续按两次 `Ctrl+D`；想清空当前上下文重新开始，直接输入 `/clear` 或 `/new`。",
        pitfall: "新手常犯的错是在同一条长对话里连续混做四五个无关需求，导致上下文越积越重、指令互相干扰。每切换一个独立任务，建议开新对话或执行 `/compact` 压缩历史。"
      },
      {
        title: "4.2  用 `@` 上下文引用与 `/` 斜杠命令提速",
        body: [
          "在 Antigravity 2.0 和 IDE 的聊天画布里，输入 `@` 会弹出上下文选择器，可以把特定文件、目录、历史会话、终端输出、规则文件甚至指定 MCP 工具直接挂载到当前消息，比口头描述路径准确得多；图片和文档也支持直接拖入或粘贴。",
          "输入 `/` 则会唤起斜杠命令菜单，把多步复杂流程封装成一键动作。不同斜杠命令对应不同工作模式，不需要你每次手写几百字的系统提示词。"
        ],
        table: {
          headers: ["斜杠命令", "适用场景", "核心效果"],
          rows: [
            ["/plan", "改动范围大、需要对齐方案的任务", "先输出分步实施计划，等你拍板后再执行"],
            ["/grill-me", "需求模糊、设计权衡还没想透", "用交互式追问帮你把边界条件和决策拍实"],
            ["/goal", "耗时长、需要持续推进的目标", "开启深度持续模式，直到达成验收条件再停"],
            ["/compact", "对话很长、上下文接近拥挤", "总结并压缩历史上下文，释放窗口空间"],
            ["/browser", "查网页、验前端页面、操作 Web 应用", "调度内置浏览器自动化能力执行页面交互"],
            ["/schedule", "周期巡检、定时汇总、延时提醒", "创建一次性定时器或 Cron 周期后台任务"],
            ["/learn", "刚纠正完 Agent 习惯或解完复杂坑", "把经验固化成持久规则或技能，下次自动生效"]
          ]
        },
        note: "✅最佳实践：改核心业务逻辑前先敲 `/plan` 或 `/grill-me`，把架构分歧消灭在写代码之前，返工率比直接动手低得多。",
        pitfall: "注意部分高级命令（如 `/boost`、`/teamwork`）受订阅计划或当前入口限制，而 `/browser` 需要本机 Chrome 调试权限；若命令不可用，先在输入 `/` 后的自动补全菜单确认当前端支持的列表。"
      }
    ]
  },
  {
    title: "第五章  Antigravity IDE 三种日常协作模式",
    intro: "很多人装上 Antigravity IDE 后，所有事情都往右侧聊天框里丢——结果改两行变量名也要等 Agent 跑半天。官方把 IDE 交互分成被动、指令、协同三档，按改动大小挑对档位，节奏感完全不一样。",
    sections: [
      {
        title: "5.1  Antigravity Tab：自动补全、Supercomplete 与 Tab 跳转",
        body: [
          "第一档是被动式预测（Antigravity Tab），专门服务“手在键盘上、思路不想被打断”的编码时刻。它会综合当前文件、已打开标签页、终端报错以及可选的剪贴板内容，把下一步改动压成一次按键。",
          "相比传统单行补全，它多了三个实用动作：Supercomplete 会以浮窗给出跨行 diff（包含删除旧代码）；Tab to Jump 会预判你下一个要改的位置，按一次 `Tab` 直接跳过去；Tab to Import 会在你用到新依赖时顺手把顶部 `import` 补全。"
        ],
        list: [
          "整段接受：按 `Tab` 键直接落盘",
          "取消建议：按 `Esc` 键立即关闭",
          "逐词接受：macOS 按 `Cmd + Right`，Linux / Windows 按 `Ctrl + Right`，适合只保留前半句"
        ],
        codeLang: "text",
        code: [
          "# 典型 Tab 连续操作流（改一个接口字段名）",
          "1. 在类型定义里把 userName 改为 displayName",
          "2. 编辑器提示 Tab to Jump -> 按 Tab 跳到下一个引用处",
          "3. Supercomplete 弹出删除旧字段并替换新字段的 diff -> 按 Tab 接受",
          "4. 新增工具函数调用后，Tab to Import 自动补齐文件顶部 import 语句"
        ],
        note: "💡小贴士：当你发现补全后半段猜偏了，别直接按 `Esc` 重写，用 `Cmd + Right`（macOS）逐词吃掉正确部分，往往比自己打更快。",
        pitfall: "常见困扰是同时装了第三方补全插件（如其他 AI Autocomplete 扩展），会导致热键冲突或幽灵文字重叠闪烁。遇到异常卡顿时，先在扩展面板禁用同类补全扩展再试。"
      },
      {
        title: "5.2  Inline Command 与 Sidebar Agent：局部重构与多步协同",
        body: [
          "第二档是指令式编辑（Inline Command），快捷键 macOS 为 `Cmd + I`、Linux / Windows 为 `Ctrl + I`。选中一段代码后按下快捷键，Agent 只改动选中区域，不会乱动文件其他部分；光标处不选中直接呼出，则用于原地生成新代码或补齐注释文档。",
          "第三档是协同式 Agent（Sidebar Chat & Agent Mode），适合跨多文件改功能、跑测试、修链路问题。编辑器内还会配合提供三项原生集成：函数/类上方的 Inline Code Lenses（一键触发 Refactor / Write Tests / Explain Code）、行内红绿 Visual Diff 审阅层，以及在编译器报错或 Problems 面板直接触发的 Diagnostic Auto-Fix。"
        ],
        orderedList: [
          "单函数重构、补注释、改正则：选中代码块按 `Cmd + I` / `Ctrl + I`，一轮搞定",
          "单点编译或 Lint 报错：直接在波浪线或 Problems 面板点 Diagnostic Auto-Fix",
          "跨模块新需求或 Bug 排查：切到 Sidebar Agent Mode，先开 Planning Mode 看计划再逐个 diff 审阅"
        ],
        codeLang: "text",
        code: [
          "# 三档协作决策速记",
          "改几行 / 补语句      -> Antigravity Tab (最快，零上下文切换)",
          "改单个函数 / 补文档  -> Inline Command (Cmd+I / Ctrl+I，改动范围锁死)",
          "跨文件 / 跑命令测试  -> Sidebar Agent + Planning Mode + Visual Diff"
        ],
        note: "✅最佳实践：在 IDE 根目录维护 `.agents/` 目录，Antigravity IDE 会自动发现并加载项目专属的 Rules、Skills 和 Plugins，确保 Tab、Inline 和 Agent 模式都遵守同一套团队代码规范。",
        pitfall: "不要把大范围重构放进 Inline Command：它只聚焦局部选区，缺少跨文件联动视角，容易改完当前函数却漏掉调用方签名，导致编译报错。"
      }
    ]
  },
  {
    title: "第六章  Antigravity 2.0 桌面端与 CLI (`agy`) 实战",
    intro: "一旦开始同时推进两三个任务——比如一边让 Agent 跑前端回归，一边整理 API 文档——单靠 IDE 侧边栏很快就会顾不过来。这一章拆解 Antigravity 2.0 桌面总控台和 `agy` 终端的实战高频用法。",
    sections: [
      {
        title: "6.1  Antigravity 2.0：多项目切换、定时任务与后台监控",
        body: [
          "Antigravity 2.0 是独立于 IDE 的桌面 Electron 应用，定位是本地 Agent 指挥中心。左侧边栏把常用管理能力收拢成五个清晰入口：New Conversation（新建会话）、Projects（切换不同仓库工作区）、Scheduled Tasks（管理 Cron 周期任务与延时任务）、Skills & Customizations（集中开关技能/规则/插件/MCP）、Settings（全局与项目级模型和权限设置）。",
          "在执行复杂任务时，右侧的辅助面板（Auxiliary Pane）会把所有过程资产拆开展示：正在跑的子 Agent（Subagents）、后台任务（Background Tasks）、生成的结构化文档（Artifacts）、修改过的文件清单（Files Changed）以及终端会话（Terminals），不用在长聊天流里来回翻找。"
        ],
        list: [
          "多项目并行：在 Projects 切换不同仓库，每个项目的权限与沙箱策略可独立覆盖全局默认",
          "后台与常驻体验：在 Settings > App Settings 中可开启保持电脑唤醒（Keep computer awake）与后台运行（Run in background），配合 Notifications 完成后系统弹窗提醒",
          "定时自动化：通过 Scheduled Tasks 配置类似“每周一早上汇总 git 提交”的周期任务，无需手动守在电脑前"
        ],
        codeLang: "text",
        code: [
          "# Antigravity 2.0 左侧边栏速查",
          "├── New Conversation       新建独立 Agent 会话",
          "├── Projects               管理与切换多个本地代码仓库",
          "├── Scheduled Tasks        配置/监控 Cron 定时任务与单次延时任务",
          "├── Skills & Customizations 查看并启停 Skills / Rules / Plugins / MCP",
          "└── Settings               切换 Gemini 模型、权限预设、沙箱、外观与通知"
        ],
        note: "💡小贴士：跑耗时较长的调研、批量代码审查或测试回归时，把任务丢给 Antigravity 2.0 后台执行并打开完成通知，自己在 IDE 里继续写另一块业务，互不阻塞。",
        pitfall: "容易忽略的一点是：如果你在 Settings 里没开启“后台运行”或电脑进入休眠，长时间定时任务或后台子任务会被系统挂起。挂机跑长任务前先核对 App Settings 里的唤醒选项。"
      },
      {
        title: "6.2  Antigravity CLI：非交互模式、会话续接与分支实验",
        body: [
          "Antigravity CLI (`agy`) 用 Go 实现，启动快、占用低，非常适合终端党、SSH 远程开发和脚本自动化。除了直接运行 `agy` 进入交互 TUI，它还提供一组高频命令行标志，把 Agent 直接接进你的 shell 管道或 CI 流程。",
          "在 TUI 内部，`/resume` 可以切回任意历史会话，`/fork`（或 `/branch`）可以把当前对话原地分叉成一条平行分支，用来对比两种不同技术方案而不会污染主对话；CLI 配置文件默认位于 `~/.gemini/antigravity-cli/settings.json`。"
        ],
        table: {
          headers: ["CLI 参数 / 命令", "作用说明", "典型用法"],
          rows: [
            ["-p / --print \"...\"", "非交互无头执行，输出结果后退出", "CI 脚本、Git Hook、Shell 管道"],
            ["-i \"...\"", "执行首条指令后保留在交互界面", "带预设任务快速进入 TUI"],
            ["-c / --continue", "续接最近一次对话会话", "中断工作后秒级恢复上下文"],
            ["--conversation <id>", "按指定会话 ID 恢复历史对话", "精准回到某次调研记录"],
            ["--mode plan | accept-edits", "启动时直接切入规划或自动接受编辑模式", "控制 Agent 自主程度"],
            ["--sandbox", "强制在隔离终端沙箱内运行命令", "审查陌生仓库时兜底安全"],
            ["--add-dir <path>", "把额外目录挂载进当前工作区", "同时跨前后端两个仓库联调"],
            ["--model <name>", "临时覆盖默认使用的 AI 模型", "按任务难度切换轻量或高阶模型"]
          ]
        },
        codeLang: "bash",
        code: [
          "# 1. 非交互模式：快速检查最近一次提交的风险点并直接输出",
          "agy -p \"检查最近一次 git diff 是否存在空指针或未捕获异常，按严重程度列出\"",
          "",
          "# 2. 续接上次会话，并额外挂载共享协议仓库目录",
          "agy -c --add-dir ../shared-proto",
          "",
          "# 3. 以规划模式启动，强制开启终端沙箱",
          "agy --mode plan --sandbox"
        ],
        note: "✅最佳实践：在 CI 或临时测试脚本里优先用 `-p` 非交互模式配合 `--sandbox`；做高风险重构前在 TUI 里先 `/fork` 留一条备份分支，方案走不通直接切回原会话。",
        pitfall: "日常开发机上不建议直接开启 `--dangerously-skip-permissions`（跳过全部确认的 YOLO 模式）。官方文档说明它仅适用于完全受控的隔离环境（如一次性容器），在宿主机使用可能导致误删文件或执行未预期脚本。"
      }
    ]
  },
  {
    title: "第七章  权限模型与终端沙箱：既放权又兜底",
    intro: "刚给 Agent 打开终端执行权限时，不少人会陷入两个极端：要么每条 `ls` 都弹窗确认点到手软，要么图省事一路全放行心里发慌。Antigravity 用“权限引擎 + 终端沙箱”把这件事拆成了可控的层次。",
    sections: [
      {
        title: "7.1  Deny > Ask > Allow 规则与三套权限预设（Default / Auto / Turbo）",
        body: [
          "Antigravity 的统一权限引擎把所有敏感操作抽象为 `action(target)` 规则（例如命令执行、跨目录读写、网络访问或 `mcp(server/action)` 工具调用），按三条清单匹配：Deny（立即拒绝）、Ask（暂停请求人工确认）、Allow（静默放行）。",
          "当多条规则同时命中同一操作时，系统严格遵守 **Deny > Ask > Allow** 的优先级——也就是说，只要写进 Deny 清单，哪怕别的规则允许也绝对拦住。为了免去逐条配置的麻烦，平台预置了三套常用档位。"
        ],
        table: {
          headers: ["预设档位", "终端沙箱状态", "沙箱外操作 / 风险动作处理", "适用场景"],
          rows: [
            ["Default", "开启（仅限工作区与临时目录，无网络）", "越界或敏感操作暂停弹窗询问（Ask）", "日常开发默认推荐，安全与效率均衡"],
            ["Auto", "开启（同上）", "安全且可逆的命令可自动评估放行，高风险仍询问", "熟悉项目结构、希望减少弹窗打断"],
            ["Turbo", "关闭终端沙箱限制", "允许直接访问文件系统与网络", "已处于独立隔离环境且需要频繁联调外部服务"]
          ]
        },
        codeLang: "text",
        code: [
          "# 在 CLI 或桌面端调整权限的常用入口",
          "CLI 交互内输入：/permissions    # 可视化查看并编辑 Allow / Ask / Deny 规则",
          "Antigravity 2.0：Settings > Permissions & Security",
          "├── Command Allowlist / Denylist   固定放行或永久禁止特定命令",
          "├── Non-Workspace File Access      控制工作区外文件访问（allow / ask / deny）",
          "├── Internet Access Policy         控制网络请求策略（allow / ask / deny）",
          "└── Browser Allowlist              限制浏览器工具允许访问的域名白名单"
        ],
        note: "✅最佳实践：在 Command Denylist 中把破坏性命令（如 `rm -rf /`、强制推送生产分支等）设为 Deny，把只读检查命令（如 `git status`、`npm test`）放进 Allowlist，既不用频繁点确认又能守住底线。",
        pitfall: "常见误会是“既然开了 Allow 规则，为什么某条命令还是被拦了”。排查第一步永远按 `Deny > Ask > Allow` 检查：往往是全局 Denylist 或更高优先级的项目规则把它盖住了。"
      },
      {
        title: "7.2  终端沙箱边界与全局/项目级权限覆盖",
        body: [
          "Terminal Sandbox 的设计目的很务实：允许 Agent 放心自动运行构建、单测、格式化、代码搜索等常规命令，而不用每次停下来问你。标准沙箱下，命令对当前工作区、Artifact / scratch 目录、系统标准二进制以及 `/tmp` 拥有读写能力，但**默认切断网络访问且禁止触碰工作区之外的宿主文件**。",
          "如果某个项目确实需要特殊策略（例如开源依赖排查项目要锁死只读，内部测试沙盒项目要放开网络），可以在 Antigravity 2.0 的项目级设置（Project-Level Settings）里覆盖五项核心配置：File Access Policy、Internet Access Policy、Sandbox Mode、Auto-Execution Policy 和 Permission Grants。项目级配置生效时优先级高于全局设置。"
        ],
        list: [
          "默认沙箱内可做的事：编译构建、运行本地单测、lint/格式化、读写仓库内文件",
          "默认沙箱会拦截的事：访问宿主敏感目录（如 `~/.ssh`）、发起外网请求、监听宿主机端口",
          "安全原则：只对真正需要外网或工作区外权限的单条命令授权，不要为省事直接关闭整个项目的沙箱"
        ],
        codeLang: "bash",
        code: [
          "# 排查沙箱拦截时的分步做法（不要整条链一起放开）",
          "# 步骤 1：在沙箱内完成本地代码准备与构建",
          "npm run build && npm test",
          "",
          "# 步骤 2：仅对真正需要访问网络的部署或拉取命令单独审批执行",
          "npm install"
        ],
        note: "⚠️注意：MCP 外部工具默认处于 `Ask` 状态，首次调用会弹窗确认。接入可信的企业内部只读 MCP 后，可按需对单个只读工具放行，写操作建议继续保留 `Ask`。",
        pitfall: "典型踩坑现象是 `npm install` 或 `curl` 在沙箱里报网络不可达或 `Operation not permitted`，容易误以为是本机断网或文件损坏。先看错误提示是否提示沙箱限制，再决定仅为该条命令授予权限，或检查项目级 Internet Access Policy。"
      }
    ]
  },
  {
    title: "第八章  自定义体系（上）：Rules 与 Skills 打造专属工作流",
    intro: "每次开新对话都要重复嘱咐一遍“别用 `any`、提交用中文、跑完测试再汇报”，不仅累，还容易漏。Antigravity 用 Rules 和 Skills 两套轻量 Markdown 文件，把你的项目规范和重复流程沉淀成 Agent 的肌肉记忆。",
    sections: [
      {
        title: "8.1  用 `AGENTS.md` / `GEMINI.md` 固化项目规则（含预算机制）",
        body: [
          "Rules 用来告诉 Agent“在这个项目里始终要遵守哪些约束”，适合写代码规范、目录约定、常用构建命令、禁止事项。最直接的方式是在仓库根目录（或任意子目录）放置 `AGENTS.md` 或 `GEMINI.md`。",
          "Antigravity 会从当前工作目录一路向上扫描到仓库根目录（包含 `.git` 的目录），沿途加载所有 `AGENTS.md` / `GEMINI.md` 并自动去重。也就是说，你可以在根目录写全仓库通用约定，在 `frontend/AGENTS.md` 里补充前端专属规则。"
        ],
        codeLang: "markdown",
        code: [
          "# 项目开发规范（保存为 <project-root>/AGENTS.md）",
          "",
          "## 常用命令",
          "- 运行单测：`pnpm test`",
          "- 类型检查：`pnpm typecheck`",
          "",
          "## 代码约束",
          "- 禁止新增 `any` 类型，外部输入必须做 schema 校验",
          "- 修改 API 返回结构时，同步更新 `docs/api.md` 与契约测试",
          "- 提交前必须运行 `pnpm typecheck` 确认零报错"
        ],
        list: [
          "单文件上限：`24 KB`（24,000 字节，展开 `@[label](path)` 引用后计算），超出部分按行边界截断",
          "总规则预算：常驻规则与全局规则共享 `20,000` Token 专用预算，超出预算的规则会降级为文件路径指针，由 Agent 按需读取",
          "格式注意：独立的 `AGENTS.md` / `GEMINI.md` 不支持 YAML frontmatter，始终对其所在目录及子目录生效"
        ],
        note: "✅最佳实践：把 `AGENTS.md` 控制在 100–200 行以内，只写高频、容易出错的硬约束和真实命令；大部头架构文档放到 `docs/` 里按需查阅，避免撑爆 24 KB 截断线。",
        pitfall: "常见错误是把整份团队 Wiki 复制粘贴进 `AGENTS.md`，触发 24 KB 截断后，写在文件末尾的关键规范直接丢失，表面看文件存在，Agent 却完全看不到。"
      },
      {
        title: "8.2  编写可复用的 Skill（`SKILL.md` 渐进式披露与目录结构）",
        body: [
          "如果说 Rules 是“时刻挂在墙上的规章制度”，那 Skills 就是“要用时才翻开的标准操作手册（SOP）”。比如发布版本、生成周报、跑数据库迁移、按模板写教程，这类多步骤流程最适合做成 Skill。",
          "为了避免几十个技能把模型上下文塞满，Antigravity 采用**渐进式披露（Progressive Disclosure）**：平时只把每个 Skill 的 `name` 和 `description` 注入上下文；只有当用户请求匹配时，Agent 才会按需读取对应的 `SKILL.md` 和支撑文件。"
        ],
        codeLang: "text",
        code: [
          ".agents/skills/release-check/",
          "├── SKILL.md          # 必需：YAML frontmatter (name + description) + 步骤说明",
          "├── scripts/          # 可选：可执行检查脚本，减少 Agent 临时拼命令出错",
          "├── references/       # 可选：较长的参考手册，按需读取节省 Token",
          "└── examples/         # 可选：标准输出样例"
        ],
        note: "💡小贴士：`SKILL.md` 的 `description` 字段决定了 Agent 能不能在正确时机自动触发它。写 `description` 时用第三人称说清“做什么”和“什么时候触发”，别只写一句空泛的口号。",
        pitfall: "新手写 Skill 最容易踩两个坑：一是忘了 YAML frontmatter 里的 `name` 或 `description` 导致无法被正确识别；二是把几千行参考文档全塞进 `SKILL.md` 主体而不是拆到 `references/`，每次触发都浪费大量上下文。"
      },
      {
        title: "8.3  发现路径与五级加载优先级",
        body: [
          "当本机全局配置和项目仓库里同时存在同名 Skill 或配置时，谁会生效？理解 Antigravity 的自动发现位置与五级优先级，排查“我改了配置怎么没生效”只需要十秒钟。",
          "项目级自定义目录默认放在仓库根目录的 `.agents/`（也兼容 `.agent/`、`_agents/`、`_agent/`），适合提交到 Git 与团队共享；个人机器级配置统一放在 `~/.gemini/config/`，对本机所有仓库生效。"
        ],
        orderedList: [
          "Workspace Project（最高优先级）：从当前工作目录向上遍历至仓库根目录发现的 `.agents/`、`AGENTS.md` 等",
          "Declared Configurations：工作区里 `skills.json` 或 `plugins.json` 显式声明的配置",
          "Global Discovery：用户全局目录 `~/.gemini/config/` 下的配置",
          "Built-in Customizations：应用内置挂载的默认技能",
          "Global Declared Configurations（最低优先级）：全局 JSON 配置里显式声明的项"
        ],
        codeLang: "markdown",
        code: [
          "---",
          "name: release-check",
          "description: >-",
          "  执行发版前检查：核对版本号、变更日志、构建产物与回归测试。",
          "  当用户要求“发版检查”“准备发布”“release check”时触发。",
          "---",
          "",
          "# 发版前检查流程",
          "1. 运行 `./scripts/check_version.sh` 校验版本号与 tag 一致",
          "2. 运行 `pnpm build && pnpm test` 确认全量通过",
          "3. 输出通过项、阻断项与待确认风险清单"
        ],
        note: "✅最佳实践：把团队共用的 Skills 和 Rules 提交进仓库 `.agents/`，把只和个人习惯相关的快捷技能放到 `~/.gemini/config/skills/`，两边天然分层不打架。",
        pitfall: "如果修改了全局 `~/.gemini/config/skills/foo/SKILL.md` 却发现行为没变，先检查当前仓库的 `.agents/skills/` 下是不是也有一个同名 `foo`——工作区优先级高于全局配置，会直接覆盖掉全局版本。"
      }
    ]
  },
  {
    title: "第九章  自定义体系（下）：MCP、Hooks、Plugins 与 Sidecars",
    intro: "Rules 和 Skills 解决的是“怎么想、怎么做”，但真正在工程里闭环，还需要让 Agent 连上外部数据库和工单系统、在改完代码后自动跑 linter、以及把整套能力一键分享给同事。这一章把剩下四块拼图补齐。",
    sections: [
      {
        title: "9.1  通过 `mcp_config.json` 接入本地与远程外部工具",
        body: [
          "MCP（Model Context Protocol）是连接 Agent 与外部数据源、API、内部系统的开放标准。配置好 MCP Server 后，Antigravity 会自动发现其暴露的工具并纳入可用工具集。",
          "配置文件可以放在全局 `~/.gemini/config/mcp_config.json`（全会话生效），也可以随插件放在 `plugins/<name>/mcp_config.json`（仅在插件启用时生效）。目前支持两种传输方式：本地进程的 **Stdio** 和远程服务的 **Streamable HTTP**。"
        ],
        codeLang: "json",
        code: [
          "{",
          "  \"mcpServers\": {",
          "    \"sqlite-helper\": {",
          "      \"command\": \"sqlite-mcp-server\",",
          "      \"args\": [\"/path/to/app.db\"],",
          "      \"env\": {",
          "        \"DB_READONLY\": \"true\"",
          "      }",
          "    },",
          "    \"internal-docs\": {",
          "      \"url\": \"https://mcp.example.com/mcp\"",
          "    }",
          "  }",
          "}"
        ],
        note: "💡小贴士：在 UI 中点击 **Additional Options (...) > MCP Servers** 可以直接查看当前已连接的 MCP 服务状态及它暴露的所有工具列表。",
        pitfall: "高频踩坑是给远程服务填了旧版 HTTP+SSE 地址（通常是 `/sse`）。官方文档明确说明已不支持旧版 2024-11-05 HTTP+SSE 传输，必须指向 Streamable HTTP 端点（通常是 `/mcp`）；如果远端只支持旧版 SSE，需要通过 `mcp-remote` 作为本地 Stdio 桥接。"
      },
      {
        title: "9.2  用 `hooks.json` 在工具执行前后挂载自动门禁",
        body: [
          "提示词约束靠模型自觉，而 Lifecycle Hooks 靠确定性的脚本兜底。在 `.agents/hooks.json` 里注册钩子后，Antigravity 会在生命周期关键节点自动执行外部脚本——例如每次工具跑完自动跑 lint、执行命令前做安全校验、或者会话结束时发送通知。",
          "Hooks 支持六种生命周期事件，其中 `PreToolUse` 和 `PostToolUse` 需要用 `matcher` 正则指定匹配哪些工具（如 `run_command`、`browser_.*` 或 `*`），其余事件采用扁平处理器列表。"
        ],
        table: {
          headers: ["Hook 事件", "触发时机", "是否需要 matcher", "典型用途"],
          rows: [
            ["SessionStart", "新会话启动时触发一次", "否（扁平列表）", "检查本机依赖、注入环境提示"],
            ["PreToolUse", "某工具执行之前", "是（工具名正则）", "安全门禁、拦截危险命令或敏感路径"],
            ["PostToolUse", "某工具执行之后", "是（工具名正则）", "自动格式化、触发 linter 或日志采集"],
            ["PreInvocation", "每次调用模型之前", "否（扁平列表）", "附加实时提醒或状态检查"],
            ["PostInvocation", "本轮工具调用结束后", "否（扁平列表）", "汇总变更状态或指标统计"],
            ["Stop", "Agent 执行循环终止时", "否（扁平列表）", "桌面通知、收尾清理或回归汇报"]
          ]
        },
        codeLang: "json",
        code: [
          "{",
          "  \"lint-checker\": {",
          "    \"PostToolUse\": [",
          "      {",
          "        \"matcher\": \"run_command|edit_file\",",
          "        \"hooks\": [",
          "          {",
          "            \"type\": \"command\",",
          "            \"command\": \"./scripts/lint.sh\",",
          "            \"timeout\": 10",
          "          }",
          "        ]",
          "      }",
          "    ]",
          "  }",
          "}"
        ],
        note: "✅最佳实践：给每个 hook 显式设置较短的 `timeout`（如 10 秒），并在开发调试期间善用 `\"enabled\": false` 临时开关，避免慢脚本拖垮整个对话节奏。",
        pitfall: "注意不同来源的同名/同事件 hooks 会合并后顺序执行；如果某个 PreToolUse 脚本依赖未安装的工具或超时卡住，会导致 Agent 每次调工具都受阻，先在终端单独跑通脚本再挂进 `hooks.json`。"
      },
      {
        title: "9.3  用 Plugins 打包分享团队能力与 Sidecars 后台常驻进程",
        body: [
          "当团队沉淀出多套 Rules、Skills、Hooks 和 MCP 配置时，零散拷贝极难维护。Plugins 就是把它们打包成可分发、带命名空间、可一键启停的标准单元——目录里只要包含 `plugin.json` 清单，放到 `.agents/plugins/<name>/` 或全局插件目录即可被自动发现，启停状态独立保存在 `config.json` 中，升级插件不会冲掉你的个人开关。",
          "此外，如果你的插件或工作流需要长期驻留的后台守护进程（如事件监听器、本地代理或周期采集器），可以通过 `sidecar.json` 声明 **Sidecars**，把进程的启动、监控和回收生命周期交给 Antigravity 统一托管。"
        ],
        codeLang: "text",
        code: [
          ".agents/plugins/team-dev-kit/",
          "├── plugin.json       # 必需：插件清单（name / author / repository 等）",
          "├── hooks.json        # 可选：必须直接放在插件根目录！",
          "├── mcp_config.json   # 可选：随插件启停的 MCP 配置",
          "├── sidecar.json      # 可选：由 Antigravity 托管的后台常驻进程",
          "├── rules/",
          "│   └── AGENTS.md     # 可选：推荐合并为一个 AGENTS.md",
          "└── skills/",
          "    └── code-review/",
          "        └── SKILL.md"
        ],
        note: "💡小贴士：命令行里可以用 `agy plugin enable <name>` / `agy plugin disable <name>` 快速切换插件，也可以在 Antigravity 2.0 的 Plugins Manager 里一键管理并查看 Agent Marketplace 里的官方与生态插件。",
        pitfall: "原生 Antigravity 插件有一个容易忽略的路径硬要求：`hooks.json` **必须直接放在插件根目录**（`<plugin_dir>/hooks.json`），不要放进 `hooks/hooks.json` 子目录。只有通过 `agy plugin install` 导入外部 Gemini CLI 或 Claude Code 扩展时才会自动做目录映射。"
      }
    ]
  },
  {
    title: "第十章  进阶自动化：用 Python SDK 编排 Agent",
    intro: "想把 Antigravity 嵌进自己的自动化测试框架、每日巡检脚本或内部研发平台里，不需要去模拟点击界面。官方开源的 Python SDK 已经把运行时二进制和异步编排接口封装好了。",
    sections: [
      {
        title: "10.1  安装 `google-antigravity` 与最小异步对话脚本",
        body: [
          "Antigravity Python SDK 发布在 PyPI（仓库地址 `google-antigravity/antigravity-sdk-python`）。使用 `pip install google-antigravity` 会自动拉取对应平台的预编译 wheel，里面包含所需的运行时二进制。",
          "核心入口是 `Agent` 异步上下文管理器，负责生命周期管理、二进制发现、工具接线与默认策略。出于安全考虑，默认初始化为**只读模式**；只有显式传入 `CapabilitiesConfig()` 时才会解锁写文件、跑命令等变更工具。"
        ],
        codeLang: "python",
        code: [
          "# 先安装 SDK（请使用 pip 获取包含运行时二进制的平台 wheel）",
          "# pip install google-antigravity",
          "",
          "import asyncio",
          "import sys",
          "from google.antigravity import Agent, LocalAgentConfig, CapabilitiesConfig",
          "",
          "async def main():",
          "    # 默认只读；传入 CapabilitiesConfig() 启用写工具（edit_file / run_command 等）",
          "    config = LocalAgentConfig(",
          "        system_instructions=\"你是代码库分析与脚本编写助手，回答简洁准确。\",",
          "        capabilities=CapabilitiesConfig(),",
          "    )",
          "",
          "    async with Agent(config) as agent:",
          "        response = await agent.chat(\"写一个列出当前目录 Python 文件的小脚本。\")",
          "        async for token in response:",
          "            sys.stdout.write(token)",
          "            sys.stdout.flush()",
          "        print()",
          "",
          "if __name__ == \"__main__\":",
          "    asyncio.run(main())"
        ],
        note: "💡小贴士：`await agent.chat(...)` 会立即返回响应对象而不会阻塞等整段生成结束，适合做流式终端输出或实时前端推送。",
        pitfall: "常见错误是直接克隆 GitHub 源码目录放进 `PYTHONPATH` 导入，却缺少平台编译的 runtime binary 导致启动失败。官方明确要求通过 `pip install google-antigravity` 安装对应平台 wheel。"
      },
      {
        title: "10.2  监听思考流（`thoughts`）、工具调用（`tool_calls`）与交互循环",
        body: [
          "在工程流水线里，你往往不仅要拿最终文本答案，还要审计 Agent 为什么这么做、调用了哪些工具、传了什么参数。SDK 的响应对象原生暴露了强类型的异步流 `response.thoughts` 和 `response.tool_calls`。",
          "如果你想五分钟搭一个带自定义系统提示词的命令行工具给团队内部使用，SDK 还内置了 `run_interactive_loop(agent)`，直接省去手写 REPL 交互循环的工作量。"
        ],
        codeLang: "python",
        code: [
          "import asyncio",
          "from google.antigravity import Agent, LocalAgentConfig, CapabilitiesConfig",
          "from google.antigravity.utils.interactive import run_interactive_loop",
          "",
          "async def inspect_stream(agent):",
          "    response = await agent.chat(\"检查 src/ 目录下的 TODO 注释并汇总。\")",
          "    # 监听推理过程增量",
          "    async for thought in response.thoughts:",
          "        print(f\"[Thinking] {thought}\")",
          "    # 监听强类型工具调用事件",
          "    async for call in response.tool_calls:",
          "        print(f\"[ToolCall] {call.name} -> {call.args}\")",
          "",
          "async def start_repl():",
          "    # 不传 capabilities 则保持只读模式，适合做安全的只读代码问答机器人",
          "    config = LocalAgentConfig(system_instructions=\"只读代码架构顾问\")",
          "    async with Agent(config) as agent:",
          "        await run_interactive_loop(agent)",
          "",
          "if __name__ == \"__main__\":",
          "    asyncio.run(start_repl())"
        ],
        note: "✅最佳实践：构建代码审查、日志分析等只需要读权限的自动化脚本时，刻意不传写入型 `CapabilitiesConfig`，从代码层锁死只读边界，比靠提示词声明“不要改文件”可靠得多。",
        pitfall: "另一个易错点是在脚本里同时消费 `response` 文本流、`thoughts` 和 `tool_calls` 时没有做好并发协调或异常捕获，导致任务中途挂起。生产流水线中建议给整段 `async with Agent(config)` 包裹超时控制（如 `asyncio.wait_for`）。"
      }
    ]
  },
  {
    title: "第十一章  常见报错排错与持续学习路线",
    intro: "遇到报错先别急着重装软件。Antigravity 的绝大多数异常集中在认证不一致、模型高峰过载、本地缓存锁死和配置路径偏差这四类，按表定位基本能在三分钟内解决。",
    sections: [
      {
        title: "11.1  高频报错速查与自救清单",
        body: [
          "下表整理了官方文档、CLI 排错指南及开发者社区中出现频率最高的六类问题，给出触发条件与直接处理动作。"
        ],
        table: {
          headers: ["报错现象", "常见触发条件", "排查与解决方法"],
          rows: [
            ["`agy: command not found`", "安装脚本跑完未刷新当前终端 `PATH`", "新开终端或把 `~/.local/bin` 加入 `~/.zshrc` 后 `source`"],
            ["`Google Cloud CLI is required` / 账号旁警告图标", "企业环境 `gcloud` 不在 `PATH`，或 ADC 与当前登录账号不一致", "执行 `gcloud auth login` 和 `gcloud auth application-default login` 后重启端"],
            ["`Agent execution terminated due to model provider overload`", "高峰时段高阶模型（如 Carbon）限流或配额耗尽", "用 `/usage` 查额度；在设置或 `--model` 临时切换至 Gemini 4 Hydrogen 或降低思考档位"],
            ["卡在 `Setting up your account` 循环", "默认浏览器拦截 OAuth 回调 Cookie，或本地状态缓存损坏", "改用已登录目标账号的 Chrome 完成授权；必要时关闭进程后备份清理 `~/.config/antigravity`"],
            ["远程 MCP 连不上或握手失败", "填入旧版 `/sse` 端点而非 Streamable HTTP 端点", "改填 `/mcp` 端点，或用 `mcp-remote` 作为本地 Stdio 桥接"],
            ["沙箱内命令报 `Operation not permitted` / 无网络", "命令试图读取工作区外文件或访问外网", "拆分命令：本地构建留在沙箱内，仅对联网步骤单独审批或调整项目权限策略"]
          ]
        },
        codeLang: "bash",
        code: [
          "# 快速体检四联命令",
          "which agy && agy --help | head -n 10",
          "ls -la .agents/ ~/.gemini/config/ 2>/dev/null",
          "gcloud auth list 2>/dev/null || echo \"未使用 gcloud（个人账号模式可忽略）\"",
          "# 查看官方最新变更日志",
          "agy changelog"
        ],
        note: "💡小贴士：想确认某个新功能或行为变化是不是刚发布的改动，直接查官方文档索引 `https://antigravity.google/llms.txt`（每个文档页 URL 末尾加 `.md` 即可拿精简 Markdown 原文），或者运行 `agy changelog`。",
        pitfall: "排查配置不生效时，最耗时间的误区是“盲目改完再重启”。更稳妥的顺序是：先核对文件路径和五级优先级（工作区 `.agents/` 覆盖全局 `~/.gemini/config/`），再看 `plugin.json` / `hooks.json` 的 JSON 语法是否多写了尾随逗号。"
      },
      {
        title: "11.2  从入门到团队落地的四周演进路线",
        body: [
          "不要第一天就把 Rules、Skills、Hooks、MCP、Sidecars、SDK 全部配齐——一次性堆太多配置反而不知道哪一层在起作用。按每周增加一个能力的节奏推进，一个月就能把 Antigravity 用顺。"
        ],
        orderedList: [
          "第 1 周（跑通主入口）：装好 Antigravity IDE 或 CLI (`agy`)，习惯用 `Tab` / `Cmd+I` / Sidebar 三档协作，练习用 `@` 喂上下文和 `/plan` 先规划后执行",
          "第 2 周（锁好安全与规则）：把 Default 沙箱和常用命令 Allowlist/Denylist 配顺手；在主力仓库写一份 100 行以内的 `AGENTS.md`，告别重复提醒",
          "第 3 周（沉淀工作流与外部工具）：把最常重复的 2 个开发流程写成 `.agents/skills/<name>/SKILL.md`；按需接入 1–2 个高价值 MCP（如文档库、数据库只读查询）和代码检查 Hook",
          "第 4 周（并行与团队扩散）：用 Antigravity 2.0 跑多任务与定时任务，把验证好用的 Rules + Skills + Hooks 打包成一个内部 Plugin 提交到团队仓库，必要时用 Python SDK 接入 CI 自动化"
        ],
        codeLang: "text",
        code: [
          "# 新手 30 分钟最小启动清单（今天就能做完）",
          "[ ] 1. 安装 agy CLI 或 Antigravity IDE / 2.0 并完成 Google 账号登录",
          "[ ] 2. 在一个真实项目里用 /plan 跑通一次小功能改动或补单测",
          "[ ] 3. 写一份 30 行的根目录 AGENTS.md（含构建命令、测试命令与 3 条核心约定）",
          "[ ] 4. 在 Settings 里确认权限为 Default 沙箱，并熟悉 /compact 与 /permissions"
        ],
        note: "✅最佳实践：团队推广工具时，先选 1 个高频痛点场景（比如 PR 自检或新手环境排查）跑通一个最小 Plugin，让大家看到真实省时效果，再逐步扩展技能库，远比一口气发全员规范文档有效。",
        pitfall: "容易走偏的做法是为了“看起来完整”给项目塞满几十个没人用的 Skill 和冗长 Rules。规则越臃肿，触发噪音越大、Token 预算越紧张；定期删掉一个月没触发过的自定义项，保持配置精干才好用。"
      }
    ]
  }
];

function resolveOutputDir() {
  if (process.env.TUTORIAL_GUIDE_OUTPUT_DIR) {
    return process.env.TUTORIAL_GUIDE_OUTPUT_DIR;
  }
  let dir = process.cwd();
  while (dir !== path.dirname(dir)) {
    if (path.basename(dir) === "kj-llm-wiki") {
      return path.join(dir, "raw", "papers");
    }
    dir = path.dirname(dir);
  }
  throw new Error("未找到 kj-llm-wiki 仓库根目录。请在 kj-llm-wiki 内运行脚本，或设置 TUTORIAL_GUIDE_OUTPUT_DIR。");
}

function run(text, opts = {}) {
  return new TextRun({
    text,
    font: opts.font || "Arial",
    size: opts.size || 24,
    bold: opts.bold,
    italics: opts.italics,
    color: opts.color || C.black,
  });
}

function p(text, opts = {}) {
  return new Paragraph({
    alignment: opts.align || AlignmentType.LEFT,
    heading: opts.heading,
    spacing: { before: opts.before ?? 80, after: opts.after ?? 120, line: 330 },
    children: [run(text, opts)],
  });
}

function noteBox(text) {
  const isWarn = text.startsWith("⚠️");
  const isBest = text.startsWith("✅");
  const fill = isWarn ? "FEF9E7" : isBest ? "E6F4EA" : C.lightBg;
  const color = isWarn ? "FBBC04" : isBest ? "34A853" : C.accent;
  return new Paragraph({
    shading: { fill, type: ShadingType.CLEAR },
    border: { left: { style: BorderStyle.SINGLE, size: 16, color } },
    spacing: { before: 100, after: 140, line: 320 },
    indent: { left: 220 },
    children: [run(text, { color: C.black, size: 22 })],
  });
}

function code(lines) {
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [9360],
    rows: lines.map((line, i) => new TableRow({
      children: [new TableCell({
        width: { size: 9360, type: WidthType.DXA },
        shading: { fill: "1E2A3A", type: ShadingType.CLEAR },
        margins: { top: 55, bottom: 55, left: 180, right: 180 },
        borders: {
          top: { style: i === 0 ? BorderStyle.SINGLE : BorderStyle.NONE, size: 1, color: "3A5070" },
          bottom: { style: i === lines.length - 1 ? BorderStyle.SINGLE : BorderStyle.NONE, size: 1, color: "3A5070" },
          left: { style: BorderStyle.SINGLE, size: 6, color: C.accent2 },
          right: { style: BorderStyle.SINGLE, size: 1, color: "3A5070" },
        },
        children: [new Paragraph({
          spacing: { after: 0 },
          children: [new TextRun({ text: line || " ", font: "Courier New", size: 18, color: "A8FF60" })],
        })],
      })],
    })),
  });
}

function dataTable(tableDef) {
  const colCount = tableDef.headers.length;
  const colWidth = Math.floor(9360 / colCount);
  const colWidths = Array(colCount).fill(colWidth);
  colWidths[colCount - 1] += 9360 - colWidth * colCount;

  const borderSpec = {
    top: { style: BorderStyle.SINGLE, size: 1, color: C.borderLight },
    bottom: { style: BorderStyle.SINGLE, size: 1, color: C.borderLight },
    left: { style: BorderStyle.SINGLE, size: 1, color: C.borderLight },
    right: { style: BorderStyle.SINGLE, size: 1, color: C.borderLight },
  };

  const headerRow = new TableRow({
    tableHeader: true,
    children: tableDef.headers.map((h, idx) => new TableCell({
      width: { size: colWidths[idx], type: WidthType.DXA },
      shading: { fill: C.headerBg, type: ShadingType.CLEAR },
      margins: { top: 100, bottom: 100, left: 120, right: 120 },
      borders: borderSpec,
      verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({
        spacing: { before: 0, after: 0 },
        children: [run(h, { bold: true, size: 20, color: C.white })],
      })],
    })),
  });

  const bodyRows = tableDef.rows.map((row, rIdx) => new TableRow({
    children: row.map((cell, cIdx) => new TableCell({
      width: { size: colWidths[cIdx], type: WidthType.DXA },
      shading: { fill: rIdx % 2 === 1 ? C.rowAlt : C.white, type: ShadingType.CLEAR },
      margins: { top: 80, bottom: 80, left: 120, right: 120 },
      borders: borderSpec,
      verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({
        spacing: { before: 0, after: 0, line: 280 },
        children: [run(cell, { bold: cIdx === 0, size: 20, color: C.black })],
      })],
    })),
  }));

  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [headerRow, ...bodyRows],
  });
}

function bullet(text) {
  return new Paragraph({
    numbering: { reference: "bullets", level: 0 },
    spacing: { before: 20, after: 60, line: 320 },
    children: [run(text)],
  });
}

function numbered(text) {
  return new Paragraph({
    numbering: { reference: "numbers", level: 0 },
    spacing: { before: 20, after: 60, line: 320 },
    children: [run(text)],
  });
}

function qrCell(title, img, desc, altName) {
  return new TableCell({
    borders: {
      top: { style: BorderStyle.NONE },
      bottom: { style: BorderStyle.NONE },
      left: { style: BorderStyle.NONE },
      right: { style: BorderStyle.NONE },
    },
    width: { size: 4680, type: WidthType.DXA },
    verticalAlign: VerticalAlign.CENTER,
    margins: { top: 200, bottom: 200, left: 200, right: 200 },
    children: [
      new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 120 }, children: [run(title, { bold: true, size: 24, color: C.primary })] }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 120 },
        children: [new ImageRun({ data: img, transformation: { width: 144, height: 144 }, type: "jpg", altText: { title, description: desc, name: altName } })],
      }),
      new Paragraph({ alignment: AlignmentType.CENTER, children: [run(desc, { size: 20, color: C.mutedText })] }),
    ],
  });
}

function coverBanner() {
  return new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [9360],
    rows: [
      new TableRow({
        children: [
          new TableCell({
            width: { size: 9360, type: WidthType.DXA },
            shading: { fill: C.coverBg, type: ShadingType.CLEAR },
            margins: { top: 520, bottom: 520, left: 360, right: 360 },
            borders: {
              top: { style: BorderStyle.NONE },
              bottom: { style: BorderStyle.SINGLE, size: 18, color: C.accent2 },
              left: { style: BorderStyle.NONE },
              right: { style: BorderStyle.NONE },
            },
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 120, after: 200 },
                children: [run(`${DISPLAY_TOPIC} 完全新手指南`, { size: 52, bold: true, color: C.white })],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { after: 120 },
                children: [run("从零开始，手把手带你入门", { size: 30, color: C.coverSub })],
              }),
              new Paragraph({
                alignment: AlignmentType.CENTER,
                spacing: { before: 80, after: 40 },
                children: [run("覆盖 Antigravity 2.0 · IDE · CLI (agy) · Gemini 4 模型 · 权限沙箱 · 自定义体系 · Python SDK", { size: 20, color: C.white })],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

function buildChildren() {
  const qrGzh = fs.readFileSync(path.join(ASSETS, "qr-gongzhonghao.jpg"));
  const qrSyh = fs.readFileSync(path.join(ASSETS, "qr-shipinhao.jpg"));
  const children = [];

  // 1. 封面页
  children.push(
    new Paragraph({ spacing: { before: 600, after: 120 }, children: [run(" ")] }),
    coverBanner(),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 560, after: 120 }, children: [run(`作者：${AUTHOR}`, { size: 28, bold: true, color: C.primary })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 600 }, children: [run(`日期：${DATE}`, { size: 24, color: C.mutedText })] }),
    noteBox("💡小贴士：这份指南基于 Google Antigravity 官方文档、自定义系统规范与 Python SDK 整理，面向零基础到进阶开发者，按“先选型上手、再配安全、最后沉淀团队自定义体系”的顺序编写。"),
    new Paragraph({ children: [new PageBreak()] })
  );

  // 2. 手动目录页（禁止使用 TableOfContents）
  children.push(
    new Paragraph({ alignment: AlignmentType.CENTER, heading: "Heading1", children: [run("目录", { size: 36, bold: true, color: C.primary })] }),
    p("前言", { size: 26, bold: true, before: 80, after: 60 })
  );
  chapters.forEach((ch) => {
    children.push(p(ch.title, { size: 26, bold: true, before: 90, after: 40, color: C.primary }));
    ch.sections.forEach((s) => {
      children.push(p(`    ${s.title}`, { size: 22, color: C.mutedText, before: 20, after: 30 }));
    });
  });
  children.push(
    p("参考来源", { size: 26, bold: true, before: 90, after: 40 }),
    p("关注我，获取更多教程", { size: 26, bold: true, before: 60, after: 40 }),
    new Paragraph({ children: [new PageBreak()] })
  );

  // 3. 前言
  children.push(
    p("前言", { heading: "Heading1", size: 36, bold: true, color: C.primary }),
    p("Google Antigravity 是 Google 推出的 AI-First 开发平台。它不是单一的编辑器插件，而是把同一套自主 Agent 引擎放进四个协同入口：独立桌面指挥中心 Antigravity 2.0、集成开发环境 Antigravity IDE、轻量命令行工具 agy，以及面向自动化流水线的 Python SDK。"),
    p("它主要解决三类实际问题：写代码时在补全、局部重构和多步 Agent 任务之间无缝切换；同时推进多个仓库任务并安全隔离终端权限；用 Rules、Skills、Hooks、MCP 和 Plugins 把团队经验和外部系统接进 Agent，避免每次对话都从零交代上下文。"),
    p("这份指南适合三类读者：第一次听说 Antigravity、想在半小时内跑通第一个任务的开发者；已经在用 IDE 或 CLI、想把权限沙箱与自定义体系配顺手的工程师；以及准备把 AI Agent 能力打包给团队复用的技术负责人。")
  );

  // 4. 正文章节
  chapters.forEach((ch) => {
    children.push(p(ch.title, { heading: "Heading1", size: 36, bold: true, color: C.primary }));
    children.push(p(ch.intro, { italics: true, color: C.mutedText, before: 40, after: 140 }));

    ch.sections.forEach((s) => {
      children.push(p(s.title, { heading: "Heading2", size: 28, bold: true, color: C.accent }));
      s.body.forEach((line) => children.push(p(line)));
      if (s.list) s.list.forEach((item) => children.push(bullet(item)));
      if (s.orderedList) s.orderedList.forEach((item) => children.push(numbered(item)));
      if (s.table) {
        children.push(dataTable(s.table));
        children.push(new Paragraph({ spacing: { before: 40, after: 80 }, children: [run(" ", { size: 12 })] }));
      }
      if (s.code) {
        children.push(code(s.code));
        children.push(new Paragraph({ spacing: { before: 40, after: 60 }, children: [run(" ", { size: 12 })] }));
      }
      if (s.note) children.push(noteBox(s.note));
      if (s.pitfall) children.push(noteBox(`⚠️注意：${s.pitfall}`));
    });
  });

  // 5. 参考来源
  children.push(
    p("参考来源", { heading: "Heading1", size: 36, bold: true, color: C.primary }),
    ...sources.map((s) => bullet(s))
  );

  // 6. 公众号 & 视频号引流页（固定独立尾页）
  children.push(
    new Paragraph({ children: [new PageBreak()] }),
    new Paragraph({ alignment: AlignmentType.CENTER, heading: "Heading1", children: [run("关注我，获取更多教程", { size: 36, bold: true, color: C.primary })] }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 280 },
      children: [run("感谢阅读这份指南！如果对你有帮助，欢迎关注我的公众号和视频号，获取更多实用技术教程、工具测评和行业干货 🎉", { size: 24, color: C.black })],
    }),
    new Table({
      width: { size: 9360, type: WidthType.DXA },
      columnWidths: [4680, 4680],
      rows: [
        new TableRow({
          children: [
            qrCell("📱 公众号", qrGzh, "扫码关注，获取图文教程", "qr-gzh"),
            qrCell("📹 视频号", qrSyh, "扫码关注，观看视频教程", "qr-syh"),
          ],
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 320 },
      children: [run("💬 有问题？欢迎在公众号后台留言，我会及时回复！", { size: 22, color: C.mutedText })],
    })
  );

  return children;
}

function slug(title) {
  return title
    .toLowerCase()
    .replace(/[`'"()（）:：、，。·/]/g, "")
    .replace(/\s+/g, "-");
}

function renderMdTable(tableDef) {
  const lines = [
    `| ${tableDef.headers.join(" | ")} |`,
    `| ${tableDef.headers.map(() => "---").join(" | ")} |`,
    ...tableDef.rows.map((r) => `| ${r.map((c) => c.replace(/\|/g, "\\|")).join(" | ")} |`),
  ];
  return lines;
}

function generateMarkdown() {
  const out = [
    "---",
    `title: ${DISPLAY_TOPIC} 完全新手指南`,
    `author: ${AUTHOR}`,
    `date: ${DATE}`,
    "---",
    "",
    `# ${DISPLAY_TOPIC} 完全新手指南`,
    "",
    `> ${AUTHOR} 出品 · 从零开始，手把手带你入门`,
    "",
    "---",
    "",
    "## 目录",
    "",
    "- [前言](#前言)",
    ...chapters.flatMap((ch) => [
      `- [${ch.title}](#${slug(ch.title)})`,
      ...ch.sections.map((s) => `  - [${s.title}](#${slug(s.title)})`),
    ]),
    "- [参考来源](#参考来源)",
    "- [关注我，获取更多教程](#关注我获取更多教程)",
    "",
    "---",
    "",
    "## 前言",
    "",
    "Google Antigravity 是 Google 推出的 AI-First 开发平台。它不是单一的编辑器插件，而是把同一套自主 Agent 引擎放进四个协同入口：独立桌面指挥中心 Antigravity 2.0、集成开发环境 Antigravity IDE、轻量命令行工具 `agy`，以及面向自动化流水线的 Python SDK。",
    "",
    "它主要解决三类实际问题：写代码时在补全、局部重构和多步 Agent 任务之间无缝切换；同时推进多个仓库任务并安全隔离终端权限；用 Rules、Skills、Hooks、MCP 和 Plugins 把团队经验和外部系统接进 Agent，避免每次对话都从零交代上下文。",
    "",
    "这份指南适合三类读者：第一次听说 Antigravity、想在半小时内跑通第一个任务的开发者；已经在用 IDE 或 CLI、想把权限沙箱与自定义体系配顺手的工程师；以及准备把 AI Agent 能力打包给团队复用的技术负责人。",
    "",
  ];

  chapters.forEach((ch) => {
    out.push(`## ${ch.title}`, "", ch.intro, "");
    ch.sections.forEach((s) => {
      out.push(`### ${s.title}`, "");
      s.body.forEach((line) => out.push(line, ""));
      if (s.list) {
        s.list.forEach((item) => out.push(`- ${item}`));
        out.push("");
      }
      if (s.orderedList) {
        s.orderedList.forEach((item, idx) => out.push(`${idx + 1}. ${item}`));
        out.push("");
      }
      if (s.table) {
        out.push(...renderMdTable(s.table), "");
      }
      if (s.code) {
        out.push(`\`\`\`${s.codeLang || "bash"}`, ...s.code, "```", "");
      }
      if (s.note) {
        const formatted = s.note
          .replace("小贴士：", "**小贴士**：")
          .replace("注意：", "**注意**：")
          .replace("最佳实践：", "**最佳实践**：");
        out.push(`> ${formatted}`, "");
      }
      if (s.pitfall) {
        out.push(`> ⚠️ **注意**：${s.pitfall}`, "");
      }
    });
  });

  out.push(
    "## 参考来源",
    "",
    ...sources.map((s) => `- ${s}`),
    "",
    "---",
    "",
    "## 关注我，获取更多教程",
    "",
    "感谢阅读这份指南！如果对你有帮助，欢迎关注我的公众号和视频号，获取更多实用技术教程、工具测评和行业干货 🎉",
    "",
    "- 📱 公众号：程序员AI破局指南（扫码关注，获取图文教程）",
    "- 📹 视频号：程序员AI破局指南（扫码关注，观看视频教程）",
    "",
    "💬 有问题？欢迎在公众号后台留言，我会及时回复！",
    ""
  );
  return out.join("\n");
}

const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 24 } } },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 36, bold: true, color: C.primary, font: "Arial" },
        paragraph: { spacing: { before: 360, after: 180 }, outlineLevel: 0 },
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 28, bold: true, color: C.accent, font: "Arial" },
        paragraph: { spacing: { before: 240, after: 120 }, outlineLevel: 1 },
      },
      {
        id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run: { size: 24, bold: true, color: C.primary, font: "Arial" },
        paragraph: { spacing: { before: 180, after: 80 }, outlineLevel: 2 },
      },
    ],
  },
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } },
        }],
      },
      {
        reference: "numbers",
        levels: [{
          level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } },
        }],
      },
    ],
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
      },
    },
    footers: {
      default: new Footer({
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              run(`${DISPLAY_TOPIC} 完全新手指南  ·  第 `, { size: 18, color: C.mutedText }),
              new TextRun({ children: [PageNumber.CURRENT], font: "Arial", size: 18, color: C.mutedText }),
              run(" 页", { size: 18, color: C.mutedText }),
            ],
          }),
        ],
      }),
    },
    children: buildChildren(),
  }],
});

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
Packer.toBuffer(doc).then((buf) => {
  const docxPath = path.join(OUTPUT_DIR, `${TOPIC}-完全新手指南.docx`);
  const mdPath = path.join(OUTPUT_DIR, `${TOPIC}-完全新手指南.md`);
  fs.writeFileSync(docxPath, buf);
  fs.writeFileSync(mdPath, generateMarkdown());
  console.log(`✅ DOCX: ${docxPath}`);
  console.log(`✅ MD:   ${mdPath}`);
}).catch((err) => {
  console.error("❌ 生成失败:", err);
  process.exit(1);
});
