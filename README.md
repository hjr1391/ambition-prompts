> [!NOTE]
> **Official Home (`LAB-01`):** This project is officially maintained under **Another Solution Lab** at **[`another-solution-lab/ambition-prompts`](https://github.com/another-solution-lab/ambition-prompts)** (`LAB-01 · By Gary`). This personal repository is preserved as a mirror for existing stargazers and links.

<p align="center">
  <img src="assets/logo.svg" alt="Ambition Prompts Logo" width="84" height="84" />
</p>

<p align="center">
  <code>ANOTHER SOLUTION LAB // LAB-01 · BY GARY · v2.1</code>
</p>

<h1 align="center">Ambition Prompts · 野心提示词</h1>

<p align="center">
  <strong>让需求更有野心，释放 AI 最大潜能。</strong><br />
  <sub>Make your prompts more ambitious. Unlock AI's full potential.</sub>
</p>

<p align="center">
  输入 <code>/ambition</code>，把一句话想法升维为<strong>敢想 100×、查得了真因、验得了真伪、跑得稳闭环</strong>的高标准任务书。<br />
  原生支持 <strong>DeepSeek Harness (<code>dsh</code>) 插件 &amp; Skill</strong> · <strong>Antigravity 插件 &amp; Skill</strong> · <strong>Claude Code / 通用 Agent Skills</strong>
</p>

---

> **不做概念玩具 · 把人还给灵感。**
>
> 很多时候不是 AI 做不到，而是我们用 2024 年的成本心智，在想法冒出来的第一秒就自己把它毙掉了。**先许愿，再让 AI 低成本探索与证伪**——本工具融合了 Claude Code 负责人 Felix Rieseberg（[*How to be more ambitious*](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/)）、Lauren Tan `@poteto`（[pstack](https://github.com/cursor/plugins/tree/main/pstack) `/sharpen` · `/reframe` · Delusional Prompts）、翁家翌 Jiayi Weng（[*Beating Neural Nets with Code*](https://trinkle23897.github.io/beating-neural-nets/) · Heuristic Learning）与社区 100× 实战工作流：外壳极简易用，内核把**目标妄想**、**编译脱模**与**安全网/扰动压测**锁在一起。

---

## 一键安装与使用（直接输入 `/ambition`）

### 1. DeepSeek Harness（`dsh` 插件 + 内置 Skill + 蓝章 Logo）

**方式 A：作为原生插件导入（推荐，一步获得 `/ambition` 斜杠命令 + `ambition` Skill + 侧边栏 Logo）**

- **Web / Desktop UI 导入**：打开左侧边栏 **Plugins（插件）→ Install（安装）**，输入：
  ```text
  github:another-solution-lab/ambition-prompts#main
  ```
- **命令行导入**：
  ```bash
  # Web profile
  dsh plugin --profile web add "github:another-solution-lab/ambition-prompts#main"

  # Desktop profile
  dsh plugin --profile desktop add "github:another-solution-lab/ambition-prompts#main"
  ```

安装启用后，直接在对话框输入：
```text
/ambition 帮我优化这个系统的检索准确率，目前小目标老漏检
```
（支持同时附带截图或文件；可显式指定 `探索模式` 或 `goal模式`；也支持通过 `ambition` 技能或 `/skill:ambition` 唤起。）

**方式 B：仅导入为轻量 Skill**
```bash
git clone https://github.com/another-solution-lab/ambition-prompts.git /tmp/ambition-prompts
mkdir -p ~/.dsh/skills && cp -R /tmp/ambition-prompts/skills/ambition ~/.dsh/skills/ambition
```

---

### 2. Antigravity（原生插件 + Logo + `/ambition` Skill）

将仓库作为插件安装到 `~/.gemini/config/plugins/ambition/`：

```bash
git clone https://github.com/another-solution-lab/ambition-prompts.git ~/.gemini/config/plugins/ambition
```

无需重启，下一轮对话即可在 Customizations 页面看到带克莱因蓝章 Logo 的 **Ambition** 插件，输入 `/ambition <你的想法或需求>` 直接生效。

---

### 3. Claude Code / Codex / OpenCode / 其他支持 Agent Skills 的工具

- **作为 Skill**：将 `skills/ambition/` 复制到 `~/.agents/skills/ambition/` 或项目 `.agents/skills/ambition/`。
- **作为 Claude Code 插件 / 命令**：仓库已包含 `.claude-plugin/plugin.json`、`commands/ambition.md` 与 `skills/ambition/SKILL.md`，直接安装即可使用 `/ambition`。
- **纯手工复制（任意网页聊天框）**：打开 [meta-prompt-ambition-upgrader.md](meta-prompt-ambition-upgrader.md) 复制模板，末尾贴上你的原始需求发送即可。

---

## v2.1 双模式自动分流

| 模式 | 适用场景 | 核心产出 |
| :--- | :--- | :--- |
| **模式 A · 探索与证伪** | 架构体检、找 100× 性能/降本/减法盲点、产品与商业压测 | **严禁先改生产代码**；先多路狂想探索与极简纯代码只读摸底（建议配 `/swarm`），再由独立红队**亲手查原始代码/日志/数据**证伪，低成本筛出真方案 |
| **模式 B · `/goal` 全自动攻坚** | 明确要动手改代码并自动跑到验收交付 | `1800 ~ 3600` 字符、零人工卡点；串联「探索与极简基线证伪 → 失败轨迹驱动的单变量进化 + `PROGRESS.md` → 扰动盲测验收与结构固化」及三道止损线 |

---

## 8 大妄想母题速查（目标妄想 × 安全网妄想）

> **预期解耦**：100× 是踢出局部最优的搜索方向放大器，不是字面死磕验收线——实测验证 5×~10× 的结构性突破即是大胜。

| 类别 | 妄想母题 | 倒逼的核心突破 |
| :--- | :--- | :--- |
| **进攻 · 性能** | 不加资源不降质，核心能力提升 **100×** | 放弃局部微调，转向预计算、索引重构或直接消灭冗余环节 |
| **进攻 · 减法** | 不减任何功能，把代码库或流程步骤**砍掉一半（−50%）** | 内联单调用封装、合并重复状态机、清除历史死代码 |
| **进攻 · 降本与编译脱模** | 不降交付质量，把成本**干掉 90%**，追问能否**构建期强 Agent 搜解、运行期零 LLM/零重型模型（Compile-to-Code）** | 把反复黑盒推理编译为确定性白盒代码、极简规则或搜索算法，彻底压低运行时成本 |
| **进攻 · 缩时** | 不降质量，把端到端交付周期**压到 1/10** | 自动化流水线、并行化与消除人工等待瓶颈 |
| **进攻 · 规模压测** | 假设用户量/数据量暴涨 **100×**，今天哪些决策立刻失效？ | 提前暴露单点瓶颈、锁竞争与存储结构天花板 |
| **进攻 · 要素突变** | 假设 AI 成本再降 **100×**，当前哪些设计其实根本没必要？ | 重新审视被旧成本锁死的产品交互与工作流假设 |
| **安全网 · 属性测试** | 把历史修过的每个 Bug 全部转为**属性测试（Property Test）** | 用生成式边界输入封死回归，而不是只测一两个手写样例 |
| **安全网 · 不变量证明** | 找出所有隐含不变量，**形式化证明或给出反例** | 在大改/大删前锁死系统底线，避开 Hyrum 定律暗雷 |

---

## 内核六大硬核引擎

| 引擎 | 核心机制 | 解决的经典翻车 |
| :--- | :--- | :--- |
| **1. 去 How + 词汇升维** | 剥离多余实现步骤与未证实猜测；注入 3~5 个精准专业词（含跨界借词与**类比失效边界**） | 告别模糊口语和“请扮演专家”的换壳话术，用精确词汇压缩意图 |
| **2. 第一性原理三问** | 强追「为什么做 / 为什么这么做 / **还有没有必要存在**」 | 防止在一条本该被删除的旧路径上白做 10% 微调 |
| **3. 实验拍板分权** | 能靠最小原型/实验分胜负的技术选型由 Agent 实测推荐；只把产品偏好留给人 | 既防止 Agent 动辄停下来问人，又防止它越权拍板产品取舍 |
| **4. 探索、极简基线与轨迹进化** | 探索禁改生产代码，先测极简纯代码基线；独立红队**亲手查原始代码/日志/数据**；迭代必读**失败轨迹（Failure Trace）**再改规则 | 既防“探索报告第一行基线是编的”，又防在重型旧架构上只盯总分盲改 |
| **5. 解释数字 + 反空真 + 扰动压测** | 性能增益必过三问（真实 Profile Limiter / 真执行与输出等价 / 多轮 A/B 中位数）+ 查 `vacuously true` + **扰动/Sim2Real 压测** | 杜绝空输入假绿测试、缓存测速作弊，以及极简启发式在干净沙盒里开环过拟合 |
| **6. 前提止损 + 结构沉淀** | 同前提连败 2 次先 **Attack the Premise** 证伪前提；高频踩坑固化进测试/Lint/脚本而非堆散文 | 防止 `/goal` 无人值守死循环空烧额度，让规则真正可执行 |

---

## 目录结构

```text
.
├── icon.svg                          # DeepSeek Harness 蓝章小图标（#002FA7 / #FAFAF8 / #67E8F9）
├── assets/logo.svg                   # Antigravity 插件与 README 高清蓝章 Logo
├── package.json                      # DeepSeek Harness Bundle 清单（dsh.bundle.patch + icon）
├── cordis.patch.yml                  # DeepSeek Harness Cordis 插件挂载配置
├── lib/index.js                      # DSH 零依赖插件入口（注册 /ambition 命令 + ambition 技能）
├── locale/{en,zh}.json               # DSH 插件管理页双语展示元信息
├── docs/DETAIL{.zh,}.md              # DSH 插件详情页双语说明
├── plugin.json                       # Antigravity 原生插件清单
├── .claude-plugin/plugin.json        # Claude Code 插件清单
├── commands/ambition.md              # 通用 Markdown /ambition 斜杠命令
├── skills/ambition/SKILL.md          # 统一标准 Agent Skill v2.1（单一事实源）
├── meta-prompt-ambition-upgrader.md  # 独立可复制版通用元提示词 v2.1
├── test/plugin.test.mjs              # 插件/清单/蓝章 SVG/v2.1 规格单元测试（npm test）
└── LICENSE                           # MIT License
```

---

## 开发与自测

```bash
npm test
```

## 许可证与归属（License & Attribution）

MIT License © 2026 [Gary Huang (@hjr1391)](https://github.com/hjr1391) · 本仓库与个人镜像 [hjr1391/ambition-prompts](https://github.com/hjr1391/ambition-prompts) 实时双推同步。

---

<p align="center">
  <sub><strong>世界不只有一种解法 · Beyond Default. Turn Sparks into Runnable Solutions.</strong></sub><br />
  <sub>An open engineering lab backed by <strong>另一种解 (Another Solution)</strong> · Code IP belongs to respective creators.</sub>
</p>
