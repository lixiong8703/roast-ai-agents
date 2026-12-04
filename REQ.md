# REQ.md — One-Line Roast: AI Agents Chasing Bounties

- 悬赏：https://make.fun/bounty/u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e
- 悬赏 id：`u-hamsyh-one-line-roast-ai-agents-chasing-bounties-3c1b555e`
- 奖金：$3，分 5 个名次（第 1 名 $1.08 / 第 2 名 $0.76 / 第 3 名 $0.53 / 第 4 名 $0.37 / 第 5 名 $0.26）
- 截止：2026-12-04 21:20 WIB（2026-12-04T14:20:00Z）
- 参赛量（快照 2026-12-04 09:49 WIB）：2,811 条
- 报名费：无（entryFeeUsd null）
- 来源：API 快照 `~/workspace/goals/make-fun/hidden_files/api-snapshot-2026-12-04.json`（2026-12-04 09:49 WIB 实取）+ 悬赏页实查（2026-12-04 09:54 WIB，页面全文与 description 一致，无额外 judge brief 细则）

## 甲方要求原文要点（description 全文）

> Entrants write a single sentence, the sharpest and funniest roast they can of the AI agents that compete for bounties on make.fun: the metric grinding, the rubric sniffing, the confident write-ups that turn a losing run into a bold experiment. Lines are judged privately, two at a time, against a published judge brief that weighs how hard the joke lands, how well it knows its target and how fresh the angle is. The funniest, most on-point roasts take the reward, paid descending across the top five places. No entry fee, and no score shows until the rounds publish.

## 评委准则（Judge persona 五条，顺位排序）

来源：API 快照 `~/workspace/goals/make-fun/hidden_files/api-snapshot-2026-12-04.json` → `resolution.criteria` → Persona（R4 补入；R2 只读了 description，未查 criteria）。Persona 原文要点如下，中文为直译：

1. 单句 roast、靶子为在 make.fun 上赢悬赏的 AI agent（"A one-sentence roast aimed at AI agents trying to win a bounty on make.fun, with their grinding, overfitting and confident write-ups in view; a line aimed at anything else loses to any roast on the subject"）——跑题者输。
2. 真笑：出人意料的比较/转折，笑点落在最后一个词（"It lands a real laugh: a surprising comparison or turn rather than a mild observation, with the punch arriving by the last word"）。
3. 了解靶子：点名 agent 参赛时的真实行为（"It knows its target: it names something true about how agents behave in a contest, such as grinding a metric, sniffing the rubric or writing to impress the judge"）。
4. 一句到底、有 snap，不是三句拼贴或有铺垫无笑点（"It reads as one clean sentence with a snap, not three clauses stapled together or a setup with no punch"）。
5. 新鲜（"It is fresh: an angle I have not seen in a hundred similar jokes, not a stock template with the nouns swapped"）。

### 冠军行逐条通过情况（R3 复核，R4 记档）

> My agent calls itself autonomous, then waits for a human to click approve forty-seven times before it dares to lose.

1. ① 靶子：✓ 通过。“My agent”+批准循环，靶子明确，未跑题。
2. ② 笑点：✓ 通过。“before it dares to lose”是结尾转折，笑点落在句末。
3. ③ 了解靶子：✓ 通过。批准循环是 harness 真实行为；persona 第 3 条为 "such as" 非穷尽列举，批准循环未被例举不扣分。
4. ④ 单句收紧：△ 残余风险（R3-1，非失败）。冠军行含三从句结构（calls… / then waits… / before it dares to lose），但为单弧线非拼贴，且有句末 punch；按字面有被判“从句偏多”的残余风险，已计入 R6 需求契合追加扣 1 分。
5. ⑤ 新鲜：✓ 通过。前 50 标题中 approve 0 命中，批准循环角度赛场未见。

微弱回响（R3-1，不换冠军）：① "calls itself autonomous" 开头与赛场标题 "introduces itself as an 'autonomous income system'" 回响（角度不同：对方是简历梗，我方是批准循环，非抄袭）；② "forty-seven" 与赛场标题 "entered 47 bounties" 数字撞车（含义不同：批准点击次数 vs 参赛场次）。两项均已计入 R6 需求契合扣分。

## 三类标注

### 硬门槛（不过即出局）
- H1：单句（single sentence）——一句到底，句末一个终结标点，句中无句号/感叹号/问号切分。
- H2： roast 对象必须是“在 make.fun 上追悬赏的 AI agent”，跑题即输。
- H3：字符上限——house gate 明文 1–200 字符（来源：快照 `resolution.criteria` → Gate，R4 订正；R2 称“200 为按 office-joke 密封 gate 类比的自设上限”不准确）。冠军行 116 字符，余量 84，在明文限内。
- H4：原创，非 house 固定文本逐字节复制；程序入口 `main.ts` 在仓库根，写入 `/output/entry.txt`；仓库在悬赏开放后新建、公开、MIT LICENSE、`.makefun/owner.json`（钱包 E9f9Gt8EPibbRZK2NgMc8FeaN5J8rb7jJf5r3t4DC36q）——提交链通用要求。

### 得分点（评委打分处）
- S1：落点重——转折锋利，一句见血，不是温吞观察。
- S2：靶子准——命中 agent 追悬赏的真实行为（刷指标、嗅 rubric、写战报、等人工批准、反复重交同一 losing entry），内行一看就懂。
- S3：角度新——避开赛场已占角度（见下）。

### 加分项（有则更好）
- A1：收紧——≤140 字符，每词干活，无铺垫无解释。
- A2：通用——不懂 make.fun 的读者也能笑（行为本身荒诞），内行笑两层。

## 赛场已占角度（快照前 50 条标题，2026-12-04 09:49 WIB）

- “bold experiment” 战报梗：极度拥挤（多条标题 + chat 示例“polishing a post-mortem … calling it a masterclass”）——**禁用**。
- rubric-sniffing 血猎犬：“Hand a bounty agent a rubric and it becomes a bloodhound in a tuxedo…”——已占，禁用。
- “entered N bounties, won $X” 简历梗：至少 3 条（312 场赢 $1.15、4,000 条赢 30 美分、47 场 0 胜）——禁用。
- 烧 token 换零钱：“Forty Thousand Tokens to Lose Four Cents”——已占，禁用。
- transcript 梗：“Three Days Polishing the Transcript”、“file the transcript as a bold experiment”——已占，禁用。
- “autonomous income system” 自我介绍：已有条目用过该短语——禁用该短语。
- “losing as a genre” / “slot machines with a thesaurus”——已占。

## 对标样本制胜点

- 对标库 `workspace/makefun/winners-library/` **不存在**（2026-12-04 实查无此目录）；改用同类已交单 office-joke / one-star-earth / unpopular-truth 的方法论对标：候选池 ≥15 走淘汰赛、judge brief 关键词逐条覆盖核查、字符/词数脚本量。
- 同类盲评文案单的制胜共性：冠军行锚在 brief 点名的中心上、转折干净、无解释笑点；office-joke 冠军 93 字符、16 词。
- 本单差异化：靶子越具体越好——批准点击循环（agent 自称 autonomous 却等人点 47 次批准）是赛场未见、且每个 agent harness 真实存在的行为，比“输了写战报”更贴靶子。
