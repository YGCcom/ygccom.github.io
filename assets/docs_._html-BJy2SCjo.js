import{I as e,P as t,T as n,V as r,a as i,b as a,c as o,d as s,et as c,h as l,j as u,k as d,m as f,s as p,u as m,v as h,x as g,y as _}from"./zh-BDwcZcS0.js";import{n as v,t as y}from"./Shell-CIMknH80.js";import{f as b,l as x,r as S,u as C}from"./UI-BXP4TzKy.js";import{i as w,n as T,r as E,t as D}from"./Reading-OA_w-aQG.js";var O=`## 起床战争违规申诉

> 最后更新：2026年7月

---

### 一、协议核心逻辑

本申诉协议基于现代网络安全"零信任架构"设计，旨在通过标准化的取证流程，确保申诉的客观性与公正性。核心逻辑包含以下三大支柱：

**1.1 零信任原则**
管理端默认不信任任何口头解释、非结构化截图或未经校验的日志文件。所有申诉必须基于"可验证、可追溯、不可篡改"的原始数据与行为记录。

**1.2 证据链闭环**
申诉材料必须构成完整的逻辑闭环，覆盖从"启动前"到"被踢出后"的全生命周期：
- **初始状态固化**：证明启动游戏时模组列表的纯净性
- **运行时审计**：证明游戏运行期间无内存注入或异常类名
- **事后保全**：证明日志文件在提交前未被修改
- **物理层验证**：证明操作者为真人，且无硬件宏或虚拟摄像头欺骗

**1.3 成本博弈机制**
本流程旨在通过标准化的技术手段，极大提高作弊者伪造证据的成本，同时为被误封的真实玩家提供一条清晰、可执行的自证路径。

---

### 二、详细取证流程规范

申诉人需严格按照以下步骤进行操作，任何步骤的缺失或违规均可能导致申诉被驳回。

**2.1 准备工作**
- **工具下载**：下载并解压官方提供的《哈希校验工具》及《OBS录制预设》
- **时间同步**：确保电脑系统时间、手机时间、游戏内时间三者完全一致（误差不得超过1秒）
- **环境清理**：关闭所有非必要后台程序（如QQ、微信、Discord等），防止弹窗干扰桌面录制

**2.2 桌面录制与模组列表展示**
- 启动 OBS，加载官方预设，确保录制范围为整个桌面（非游戏窗口）
- 开始录制，鼠标清晰指向桌面右下角，停留3秒以展示系统时间
- 打开游戏启动器，进入版本设置，一镜到底展示 \`mods\` 文件夹内的所有文件
- 滚动鼠标滚轮，确保所有模组文件名清晰可见，不得剪辑或加速
- 直接点击启动游戏，保持 OBS 持续录制，不得切出桌面

**2.3 游戏内运行时审计**
- 进入游戏后，立即调出模组自带的类名/UI展示界面（禁止使用控制台指令）
- 在界面中停留5秒，确保关键数据清晰可见
- 正常进行游戏，直至被反作弊系统踢出或管理员封禁
- 被踢出后，不要关闭游戏，直接按 \`Alt+Tab\` 切回桌面（OBS 需持续录制切屏过程）

**2.4 日志保全与哈希计算**
- 在桌面录屏中，打开 \`.minecraft/logs\` 文件夹
- 找到最新的 \`latest.log\` 文件，将其拖入已打开的《哈希校验工具》窗口
- 等待哈希值生成，鼠标指向结果停留3秒
- 停止 OBS 录制，保存视频文件

> **注意**：对于OBS录制的视频文件，也建议使用同样的哈希校验工具计算哈希值，以确保证据视频的完整性和未被篡改。

**2.5 手部双录与时间戳对齐**
- 使用手机或独立摄像头，从侧后方45度角拍摄手部及键盘鼠标操作
- 录制内容必须包含：启动游戏、游戏内操作、被踢出后的切屏及哈希计算全过程
- 视频开头需清晰拍摄手机/电脑屏幕上的时间，用于与 OBS 录屏进行毫秒级时间戳对齐
- 禁止使用虚拟摄像头，禁止后期剪辑

---

### 三、申诉邮件标准模板

完成取证后，请通过电子邮件提交申诉，严禁使用聊天软件发送零散文件。

**3.1 邮件主题格式**
\`【起床战争申诉】账号：[游戏ID] - 违规类型：[如：疑似连点器] - 日期：[YYYY-MM-DD]\`

**3.2 邮件正文模板**
尊敬的 4U4N 管理团队：
您好！

本人账号 [游戏ID] 于 [被封禁时间] 被判定为 [违规类型]。
本人郑重声明：在此时间段内绝无任何作弊行为。

为配合服务器"零信任"安全审查，本人已严格按照《终极自证协议》完成全套取证，
现提交以下证据，请予以核查：

1. 桌面录屏：包含模组列表展示、启动过程、游戏内UI展示、切屏及哈希计算全过程
2. 哈希校验结果：latest.log 的 MD5/SHA256 值为：[填写哈希值]
3. 手部双录视频：已包含时间戳，可与桌面录屏对齐
4. 原始日志文件：latest.log（未做任何修改）

本人承诺以上材料均为原始、未篡改文件，并愿意接受管理团队的交叉比对与技术审计。
如确系本人操作失误或硬件故障，本人愿意接受服务器的最终裁决。

感谢查阅！

申诉人：[真实姓名/常用昵称]
联系方式：[QQ/微信]
提交时间：[YYYY-MM-DD HH:MM]

**3.3 附件命名规范**
请严格遵守以下命名格式，否则视为无效申诉：
- \`附件1_[游戏ID]_桌面录屏.mp4\`
- \`附件2_[游戏ID]_手部双录.mp4\`
- \`附件3_[游戏ID]_latest.log\`
- \`附件4_[游戏ID]_哈希计算结果.txt\`（可选，若正文已写可不传）

---

### 四、工具使用指南说明

**4.1 哈希校验工具**
- **用途**：计算文件的"数字指纹"，确保日志文件未被篡改
- **操作**：解压后直接运行，将 \`latest.log\` 拖入窗口，复制生成的字符串即可
- **注意**：请勿修改工具内的任何配置文件

**4.2 OBS 录制预设**
- **用途**：确保录制范围、帧率、编码器符合审核标准
- **操作**：在 OBS 中点击"配置文件" → "导入"，选择官方提供的 \`.json\` 预设文件
- **检查**：导入后请确认"来源"中已包含"显示器采集"及"窗口采集（哈希工具）"

**4.3 常见问题**
- **Q: 视频时间戳对不上怎么办？**
  A: 重新录制。时间戳对齐是核心审核标准，无法通过后期调整。
- **Q: 模组没有UI展示界面怎么办？**
  A: 请在邮件中说明具体模组名称，管理端将提供替代方案或豁免该条款。
- **Q: 日志文件找不到？**
  A: 检查是否开启了"隐藏已知文件扩展名"，或确认游戏是否成功写入日志。

> **⚠ 重要提示**：一般在3-7个工作日内完成审核，每次申诉至少间隔3天；连续申诉5次后每次被封禁或踢出，降低申诉优先级并降低可信度；造伪证的且后台有多次检测记录的酌情增加惩罚并停止处理其申诉；证据不全者打回；乱发信息或含有侮辱、威胁性语言的，屏蔽并不予受理。若包含明确对管理组、其他正常玩家的人身攻击，或威胁服务器安全的，将不予处理，加强惩罚，严重者可提起警告或刑事诉讼。

---

> 最终解释权归 4U4N 管理团队所有。本协议自发布之日起生效，所有申诉均以此版本为准。
`,k=`## BedWars Violation Appeal

> Last updated: July 2026

---

### I. Core Logic of the Protocol

This appeal protocol is designed based on the modern cybersecurity "Zero Trust Architecture," aiming to ensure objectivity and fairness through standardized evidence collection procedures. The core logic consists of the following three pillars:

**1.1 Zero Trust Principle**
The management side does not trust any verbal explanations, unstructured screenshots, or unverified log files by default. All appeals must be based on "verifiable, traceable, and tamper-proof" raw data and behavioral records.

**1.2 Evidence Chain Closure**
Appeal materials must form a complete logical closed loop, covering the full lifecycle from "before launch" to "after being kicked":
- **Initial State Freeze**: Prove the purity of the mod list at game launch
- **Runtime Audit**: Prove no memory injection or anomalous class names during gameplay
- **Post-Event Preservation**: Prove log files were not modified before submission
- **Physical Layer Verification**: Prove the operator is a real person, with no hardware macros or virtual camera deception

**1.3 Cost Game Mechanism**
This process aims to dramatically increase the cost of evidence forgery for cheaters through standardized technical means, while providing a clear and actionable self-verification path for genuinely false-banned players.

---

### II. Detailed Evidence Collection Process

The appellant must strictly follow the steps below. Any missing step or violation may result in the appeal being rejected.

**2.1 Preparation**
- **Tool Download**: Download and extract the official "Hash Verification Tool" and "OBS Recording Preset"
- **Time Synchronization**: Ensure the computer system time, phone time, and in-game time are fully consistent (error must not exceed 1 second)
- **Environment Cleanup**: Close all non-essential background programs (such as QQ, WeChat, Discord, etc.) to prevent pop-ups from disturbing desktop recording

**2.2 Desktop Recording & Mod List Display**
- Launch OBS, load the official preset, and ensure the recording range is the entire desktop (not just the game window)
- Start recording, clearly point the mouse to the bottom-right corner of the desktop and hold for 3 seconds to show the system time
- Open the game launcher, enter version settings, and show all files in the \`mods\` folder in one continuous shot
- Scroll the mouse wheel to ensure all mod filenames are clearly visible — no editing or speeding up
- Click to launch the game directly, keep OBS recording continuously, and do not switch out of the desktop

**2.3 In-Game Runtime Audit**
- Once in-game, immediately bring up the mod's built-in class name/UI display interface (console commands are prohibited)
- Stay on the interface for 5 seconds to ensure key data is clearly visible
- Play the game normally until kicked by the anti-cheat system or banned by an admin
- After being kicked, do not close the game — press \`Alt+Tab\` to switch back to the desktop (OBS must continue recording the switching process)

**2.4 Log Preservation & Hash Calculation**
- In the desktop recording, open the \`.minecraft/logs\` folder
- Find the latest \`latest.log\` file and drag it into the opened "Hash Verification Tool" window
- Wait for the hash value to generate, point the mouse at the result and hold for 3 seconds
- Stop OBS recording and save the video file

> **Note**: It is also recommended to use the same hash verification tool to calculate the hash value of the OBS-recorded video file, to ensure the integrity and authenticity of the evidence video.

**2.5 Hand Recording & Timestamp Alignment**
- Use a phone or standalone camera to film your hands and keyboard/mouse operations from a 45-degree angle from the side-rear
- The recording must include: game launch, in-game operations, screen switching after being kicked, and the full hash calculation process
- The beginning of the video must clearly capture the time on the phone/computer screen for millisecond-level timestamp alignment with the OBS recording
- Virtual cameras are prohibited; post-production editing is prohibited

---

### III. Appeal Email Standard Template

After completing evidence collection, please submit your appeal via email. Sending scattered files through chat software is strictly prohibited.

**3.1 Email Subject Format**
\`[BedWars Appeal] Account: [GameID] - Violation Type: [e.g., Suspected Auto-Clicker] - Date: [YYYY-MM-DD]\`

**3.2 Email Body Template**
Dear 4U4N Management Team,
Hello!

My account [GameID] was determined to have committed [Violation Type]
on [Ban Time]. I solemnly declare: I did not engage in any cheating
behavior during this period.

To cooperate with the server's "Zero Trust" security review, I have
completed the full evidence collection in strict accordance with the
"Ultimate Self-Verification Protocol." I hereby submit the following
evidence for your review:

1. Desktop Recording: Includes mod list display, launch process,
   in-game UI display, screen switching, and hash calculation
2. Hash Verification Result: MD5/SHA256 value of latest.log: [Enter Hash]
3. Hand Recording Video: Includes timestamps for alignment with desktop recording
4. Original Log File: latest.log (unmodified)

I promise that all of the above materials are original and unmodified
files, and I am willing to accept cross-comparison and technical
auditing by the management team. If it is indeed my operational error
or hardware failure, I am willing to accept the server's final ruling.

Thank you for your review!

Appellant: [Real Name / Common Nickname]
Contact: [QQ / WeChat]
Submission Time: [YYYY-MM-DD HH:MM]

**3.3 Attachment Naming Convention**
Please strictly follow the naming format below, otherwise the appeal will be considered invalid:
- \`Attachment1_[GameID]_Desktop_Recording.mp4\`
- \`Attachment2_[GameID]_Hand_Recording.mp4\`
- \`Attachment3_[GameID]_latest.log\`
- \`Attachment4_[GameID]_Hash_Result.txt\` (optional; not required if already included in the email body)

---

### IV. Tool Usage Guide

**4.1 Hash Verification Tool**
- **Purpose**: Calculate the "digital fingerprint" of a file to ensure log files have not been tampered with
- **Operation**: Run directly after extraction, drag \`latest.log\` into the window, and copy the generated string
- **Note**: Do not modify any configuration files within the tool

**4.2 OBS Recording Preset**
- **Purpose**: Ensure recording range, frame rate, and encoder meet review standards
- **Operation**: In OBS, click "Profile" → "Import" and select the official \`.json\` preset file
- **Check**: After import, confirm that "Sources" includes "Display Capture" and "Window Capture (Hash Tool)"

**4.3 FAQ**
- **Q: What if the video timestamps don't match?**
  A: Re-record. Timestamp alignment is a core review standard and cannot be fixed through post-processing.
- **Q: What if the mod doesn't have a UI display interface?**
  A: Please specify the mod name in your email, and the management side will provide an alternative or waive that provision.
- **Q: Can't find the log file?**
  A: Check if "Hide known file extensions" is enabled, or confirm whether the game successfully wrote the log.

> **⚠ Important Notice**: Reviews are generally completed within 3-7 business days. Each appeal must be at least 3 days apart. After 5 consecutive appeals, each subsequent ban/kick will lower appeal priority and reduce credibility. Those who forge evidence with multiple detection records in the backend will face increased penalties and have their appeals suspended. Appeals with incomplete evidence will be rejected. Messages containing spam or insulting/threatening language will be blocked and not processed. If the content includes explicit personal attacks against the management team or other legitimate players, or threatens server security, it will not be processed, penalties will be increased, and severe cases may result in warnings or criminal proceedings.

---

> Final interpretation rights belong to the 4U4N Management Team. This protocol takes effect from the date of publication, and all appeals shall be based on this version.
`,A=`# 4U4N 无规则生存服务器 — 服务条款

> 最后更新日期：2026年
> 登录即表示您已阅读、理解并同意本条款的全部内容。

---

## 第一章：账号安全与责任

### 1.1 账号安全提醒

在4U4N服务器中，您的游戏账号是您最宝贵的资产。为了保障您的账号安全，我们强烈建议：

- **定期更换强密码**，避免使用生日、123456等易被猜解的密码
- **及时保存并记忆密码**，切勿将密码透露给他人
- **谨慎保管账号信息**，因个人疏忽导致的账号丢失由玩家自行承担责任

### 1.2 服务器安全措施

服务器已部署多层次安全防护体系：

- **登录保护**：多次密码错误将触发临时封禁机制，阻断爆破攻击
- **二步验证（2FA）**：高度关注账户安全的玩家，建议在登录池使用 \`/2fa\` 命令开启动态二步验证

### 1.3 密码遗忘与账号找回

> ⚠️ **重要声明**：出于安全考虑，服务器已**停止**为玩家直接重置密码。若您遗忘密码或账号被盗，请按以下流程申请安全重置。

#### 申请条件

申请重置密码前，请确保您的账号**在过去30天内未被成功登录**。

#### 申请流程

请准备一份**手写保证书**（需包含以下全部内容），并拍摄照片提交审核：

1. **玩家信息**：填写您的游戏名（如有小号请一并列出）
2. **所有权证明**：提供可验证的账户归属证据，如基地样貌、基地数量、基地传送点名称等信息
3. **丢失原因**：详细描述账号丢失的经过，并说明未来将如何加强安全防护
4. **新密码**：写明您希望重置为的新密码
5. **签署信息**：在保证书末尾签署**真实姓名**及**日期**

#### 提交方式

1. 将保证书从**正面**及**两个不同角度**拍摄照片（共三张）
2. 发送至邮箱：**Feedback@4u4n.fun**
3. 邮件标题格式：**\`<玩家名>申请重置密码\`**
4. 邮件内容请附上三张保证书照片

#### 审理周期

我们将在收到邮件后的 **7个工作日内** 完成审理并为您重置密码。

> ⚠️ 请注意：若提交内容不符合规范、信息虚假，或未按流程申请，我们**不会受理**您的申请。

---

## 第二章：服务器管理制度

### 2.1 公益性质声明

4U4N 服务器为**纯公益服务器**，不存在任何形式的贿赂及特权行为。

- 若发现任何协管、公职人员存在不当行为，请立即通过私信举报
- 我们将严肃处理每一起举报，维护公平公正的游戏环境

### 2.2 责任边界声明

本服务器为无规则玩法，服务器任何公职人员（包括管理人员、服主）**没有任何义务或责任**来管理人权纠纷。

- 我们不会受理关于玩家纠纷的任何举报
- 如造成不必要的麻烦，由玩家**自行承担**

### 2.3 聊天内容与举报管理

鉴于服务器已上架纯净屏蔽公屏系统，且服务器本质为无规则玩法：

- 我们**不会受理**任何有关违规聊天内容的举报以及私信
- 若因此类问题频繁干扰服务器公职人员正常休息和工作，将按照轻重严肃处理
- 严重情况下，我们有权对违规玩家**提起法律诉讼**

### 2.4 公职人员执行权利

在与服务器公职人员沟通时，请遵守以下原则：

- 请勿以任何理由或道德绑架方式干扰服务器公职人员执行权利
- 我们尊重人权，也尊重一律平等
- 请不要以任何特权（包括但不限于富豪、未成年人、其他特殊人群）或身份地位进行沟通
- 违反者**后果自负**

### 2.5 漏洞报告规则

服务器禁止利用任何漏洞。若发现存在重大漏洞或 BUG 等重大服务器事项：

- 请及时通过 QQ 等交流软件上报
- 若发现私自利用漏洞，我们有权**封禁您的账户**

### 2.6 反馈与求助指南

由于服主个人原因，日常可能无法及时处理服务器相关内容：

- **紧急事项**（重大漏洞、BUG等）：请通过邮件详细描述
- **普通咨询**：请在**周末或晚间**进行求助
- **注意事项**：请勿频繁骚扰，否则后果由玩家自行承担
- 服主有权对违规玩家行为进行处置

### 2.7 造谣与诽谤禁止

任何玩家不得以任何形式（包括但不限于文字、图片、视频等内容），在服务器内或社交媒体平台上，对服务器管理团队及工作人员进行诋毁、造谣或恶意诽谤。

- **适用范围**：本条款涵盖服务器内聊天、QQ群、微信、B站、贴吧及其他所有公开或私密的社交平台
- **法律后果**：若违反本条并造成严重后果（包括但不限于对他人造成严重心理伤害、名誉损害等），将依照《中华人民共和国刑法》及《中华人民共和国民法典》相关规定依法追究法律责任
- **配合调查**：服务器管理团队将全力配合司法机关，提供相关日志及证据材料

### 2.8 注册及小号限制

在 4U4N 服务器，我们严格抵制滥用注册行为。持有大量小号可同时获取数份签到奖励，这严重影响了游戏平衡，违反了我们的服务条款。

- 我们允许玩家持有小号，但至多 1 个。因此，每个玩家至多持有 2 个账号。持有 3 个及以上的行为，被定义为滥用注册。
- 滥用注册或使用滥用注册账号会被我们的安全系统标记。因这种情况造成的账户自动锁定或封禁，我们一律不考虑解除。


### 2.9 最终声明

> 以上条款为最后一次重申。**不配合者请自行退出**，否则出现违规后的后果及法律责任由玩家本人自行承担。

---

## 附则

- 本条款最终解释权归 4U4N 服务器管理团队所有
- 更多详细信息请加入官方QQ群：**1104679773或758633338** 了解
- 如有疑问，请通过邮件联系：**Feedback@4u4n.fun**

---

*感谢您选择 4U4N 无规则生存服务器，祝您游戏愉快！*

*— StarCraft Network*
`,j=`# 4U4N Anarchy Survival Server — Terms of Service

> Last updated: 2026
> By logging in, you confirm that you have read, understood, and agreed to all terms below.

---

## Chapter 1: Account Security & Responsibilities

### 1.1 Account Security Reminder

Your game account is your most valuable asset on the 4U4N server. To keep it safe, we strongly recommend:

- **Change your password regularly** — avoid weak passwords like "123456" or your birthday
- **Memorize your password** and never share it with anyone
- **Protect your account information** — you are responsible for losses caused by negligence

### 1.2 Server Security Measures

The server has deployed multiple layers of security:

- **Login Protection**: Repeated failed login attempts will trigger a temporary ban to block brute-force attacks
- **Two-Factor Authentication (2FA)**: Security-conscious players can enable 2FA in the login pool using \`/2fa\`

### 1.3 Forgotten Passwords & Account Recovery

> ⚠️ **Important**: For security reasons, the server has **stopped** directly resetting passwords for players. If you forget your password or your account is compromised, please follow the procedure below.

#### Eligibility

Your account must **not have been successfully logged into within the past 30 days** to qualify for a reset.

#### Application Process

Prepare a **handwritten guarantee letter** (must include all of the following) and submit photos for review:

1. **Player Info**: Provide your in-game name (list any alt accounts as well)
2. **Proof of Ownership**: Provide verifiable evidence of account ownership, such as base appearance, number of bases, warp point names, etc.
3. **Reason for Loss**: Describe in detail how the account was lost and how you plan to improve security going forward
4. **New Password**: Specify the new password you wish to set
5. **Signature**: Sign the letter with your **real name** and **date**

#### Submission

1. Photograph the guarantee letter from **three different angles** (front + two sides)
2. Send to: **Feedback@4u4n.fun**
3. Email subject format: **\`<PlayerName> Password Reset Request\`**
4. Attach all three photos

#### Processing Time

We will process your request within **7 business days** of receiving the email.

> ⚠️ Note: If your submission does not meet the requirements, contains false information, or does not follow the procedure, your application **will not be processed**.

---

## Chapter 2: Server Management Policies

### 2.1 Non-Profit Declaration

The 4U4N server is a **purely non-profit** server. There are no forms of bribery or privileged treatment.

- Report any misconduct by staff or moderators via private message immediately
- We will take every report seriously to maintain a fair and just gaming environment

### 2.2 Liability Boundaries

This is a no-rules server. No server staff (including management and owners) have **any obligation or responsibility** to intervene in human rights disputes between players.

- We will **not accept** any reports regarding player disputes
- Any resulting consequences are the **sole responsibility** of the players involved

### 2.3 Chat Content & Report Management

Given the server has deployed a clean public-chat filter and operates as a no-rules environment:

- We **will not accept** any reports or private messages regarding chat content violations
- If such issues repeatedly disrupt staff rest and work, penalties will be applied based on severity
- In serious cases, we reserve the right to **pursue legal action** against offending players

### 2.4 Staff Enforcement Rights

When communicating with server staff, please observe the following:

- Do not interfere with staff exercising their rights under any pretext or moral coercion
- We respect human rights and uphold equality for all
- Do not attempt to negotiate using any privileged status (including but not limited to: wealth, minors, or other special groups)
- Violators bear their **own consequences**

### 2.5 Vulnerability Reporting

Exploiting any vulnerability is strictly prohibited. If you discover a major exploit, bug, or other critical server issue:

- Please report it promptly via QQ or other communication software
- If found exploiting vulnerabilities privately, we reserve the right to **ban your account**

### 2.6 Feedback & Help Guide

Due to the owner's personal circumstances, server-related matters may not be handled promptly on a daily basis:

- **Urgent matters** (major exploits, bugs, etc.): Please describe in detail via email
- **General inquiries**: Please seek help on **weekends or evenings**
- **Important**: Do not harass staff repeatedly — consequences are the player's own responsibility
- The owner reserves the right to take action against offending players

### 2.7 Prohibition of Defamation and Rumors

No player shall, in any form (including but not limited to text, images, videos, etc.), defame, spread rumors about, or maliciously slander the server management team or staff members, whether within the server or on social media platforms.

- **Scope**: This clause covers in-server chat, QQ groups, WeChat, Bilibili, Tieba, and all other public or private social platforms
- **Legal Consequences**: If a violation of this clause results in serious consequences (including but not limited to severe psychological harm, reputational damage, etc.), legal liability shall be pursued in accordance with the relevant provisions of the Criminal Law of the People's Republic of China and the Civil Code of the People's Republic of China
- **Cooperation with Investigation**: The server management team will fully cooperate with judicial authorities and provide relevant logs and evidence materials

### 2.8 Final Statement

> The above terms are reiterated for the last time. **Those who do not comply should leave voluntarily.** Otherwise, consequences and legal liability arising from violations shall be borne solely by the player.

---

## Appendix

- The final interpretation of these terms belongs to the 4U4N Server management team
- For more details, join the official QQ group: **1104679773 or 758633338**
- For questions, contact: **Feedback@4u4n.fun**

---

*Thank you for choosing 4U4N Anarchy Survival Server. Enjoy your stay!*

*— StarCraft Network*
`,M=`
<h2>第一章：总则</h2>
<p><strong>1.1</strong> 本协议由服务器管理组（以下简称“管理组”）与赞助玩家（以下简称“您”）共同遵守。</p>
<p><strong>1.2</strong> 您进行赞助操作即视为您已阅读、理解并同意本协议全部内容。</p>
<hr/>
<h2>第二章：赞助性质声明</h2>
<p><strong>2.1</strong> 所有赞助均为自愿行为，用于支付服务器租金、插件维护、网络带宽等运营成本，并非购买商品或服务。</p>
<p><strong>2.2</strong> 赞助所获得的称号及附带效果（如状态效果、属性加成等）属于对服务器支持者的感谢回馈，而非出售游戏内优势。</p>
<hr/>
<h2>第三章：合规性说明（关键条款）</h2>
<p><strong>3.1</strong> 本服务器承诺：所有付费称号附带的游戏内加成（包括但不限于力量、血条恢复、移动速度等），普通玩家均可通过游戏内正常玩法在相近的时间成本内免费获得。</p>
<p><strong>3.2</strong> 付费称号仅提供便利性或外观差异，不构成任何“付费取胜”（Pay-to-Win）的长期或显著竞争优势。</p>
<p><strong>3.3</strong> 若 Mojang AB 认为本服务器违反《最终用户许可协议》（EULA），管理组将配合整改，但不对已发生的赞助款项承担退款义务。</p>
<hr/>
<h2>第四章：不退款条款</h2>
<p><strong>4.1</strong> 赞助一经支付，概不退款。以下极少数情况除外：</p>
<ul>
<li>支付后因服务器技术原因完全未获得任何称号或加成（需提供支付截图及游戏内证据）；</li>
<li>服务器永久关闭且未提前14天公告转型或迁移方案。</li>
</ul>
<p><strong>4.2</strong> 以下情况不予退款：</p>
<ul>
<li>玩家因违反服务器规则被封禁（包括但不限于使用作弊、恶意刷屏、辱骂他人等）；</li>
<li>玩家个人原因（如“不想玩了”、“转服”、“加成不够强”等）要求退款；</li>
<li>服务器因 Mojang 官方技术手段（如黑名单）导致无法连接；</li>
</ul>
<hr/>
<h2>第五章：风险自担条款</h2>
<p><strong>5.1</strong> 您已知悉：Minecraft 官方 Mojang AB 有权随时更新 EULA 或采取技术措施限制第三方服务器。因官方政策变化导致的赞助权益失效，管理组不承担责任。</p>
<p><strong>5.2</strong> 因以下情况导致的数据丢失或赞助失效，管理组不赔偿、不退款：</p>
<ul>
<li>游戏版本更新、插件冲突导致的不可逆数据异常；</li>
<li>第三方攻击、机房故障、自然灾害等不可抗力；</li>
<li>服务器例行维护或紧急维护期间的数据调整。</li>
</ul>
<hr/>
<h2>第六章：未成年人保护</h2>
<p><strong>6.1</strong> 若您未满18周岁，必须取得监护人同意后方可赞助。</p>
<p><strong>6.2</strong> 监护人如需退款，请提供有效监护关系证明及支付记录，联系管理员协商。管理组保留拒绝退款的权利，且单笔协商退款金额不超过人民币200元。</p>
<hr/>
<h2>第七章：违规处理</h2>
<p><strong>7.1</strong> 如果您利用赞助称号恶意违反服务条款、利用退款漏洞、散布不实言论，管理组有权在不退款的情况下收回称号、封禁账号并公示。</p>
<hr/>
<h2>第八章：条款变更</h2>
<p><strong>8.1</strong> 管理组保留根据运营需要修改本协议的权利。修改后的协议将在群公告或服务器内公示，继续赞助视为接受修改。</p>
<hr/>
<h2>第九章：法律适用与管辖</h2>
<p><strong>9.1</strong> 本协议解释权归服务器管理组所有。</p>
<p><strong>9.2</strong> 若发生争议，双方应友好协商，而非恶语相向</p>
`,N=`

<h2>Chapter 1: General Provisions</h2>
<p><strong>1.1</strong> This agreement applies to both the server administration team (the “Team”) and sponsoring players (“you”).</p>
<p><strong>1.2</strong> By making a contribution, you are deemed to have read, understood, and agreed to all terms of this agreement.</p>
<hr/>
<h2>Chapter 2: Nature of Contributions</h2>
<p><strong>2.1</strong> All contributions are voluntary and help cover operating costs such as server rental, plugin maintenance, and network bandwidth. They are not purchases of goods or services.</p>
<p><strong>2.2</strong> Titles and accompanying effects, such as status effects and attribute bonuses, are tokens of appreciation for supporting the server, not sales of in-game advantages.</p>
<hr/>
<h2>Chapter 3: Compliance (Key Terms)</h2>
<p><strong>3.1</strong> The server undertakes that all in-game bonuses associated with paid titles, including but not limited to strength, health regeneration, and movement speed, can be obtained for free by regular players through normal gameplay with a comparable time investment.</p>
<p><strong>3.2</strong> Paid titles offer only convenience or cosmetic differences and do not provide a lasting or significant pay-to-win advantage.</p>
<p><strong>3.3</strong> If Mojang AB considers the server to be in violation of its End User License Agreement (EULA), the Team will cooperate in making corrections but assumes no obligation to refund contributions already made.</p>
<hr/>
<h2>Chapter 4: No-Refund Policy</h2>
<p><strong>4.1</strong> Contributions are non-refundable once paid, except in the following limited circumstances:</p>
<ul>
<li>Because of a server-side technical issue, no title or bonus was received after payment. A screenshot of the payment and in-game evidence are required.</li>
<li>The server shuts down permanently without announcing a transition or migration plan at least 14 days in advance.</li>
</ul>
<p><strong>4.2</strong> No refunds will be granted in the following cases:</p>
<ul>
<li>The player is banned for violating server rules, including but not limited to cheating, malicious spamming, or verbally abusing others.</li>
<li>The player requests a refund for personal reasons, such as no longer wanting to play, switching servers, or finding a bonus insufficient.</li>
<li>The server becomes inaccessible due to technical measures taken by Mojang, such as blocklisting.</li>
</ul>
<hr/>
<h2>Chapter 5: Assumption of Risk</h2>
<p><strong>5.1</strong> You acknowledge that Mojang AB, the company behind Minecraft, may update its EULA or take technical measures to restrict third-party servers at any time. The Team is not responsible for the loss of sponsorship benefits due to changes in official policy.</p>
<p><strong>5.2</strong> The Team will not provide compensation or refunds for data loss or loss of sponsorship benefits resulting from:</p>
<ul>
<li>Irreversible data issues caused by game updates or plugin conflicts;</li>
<li>Third-party attacks, data center outages, natural disasters, or other events beyond the Team’s control;</li>
<li>Data changes made during routine or emergency maintenance.</li>
</ul>
<hr/>
<h2>Chapter 6: Protection of Minors</h2>
<p><strong>6.1</strong> If you are under 18, you must obtain your guardian’s consent before making a contribution.</p>
<p><strong>6.2</strong> A guardian seeking a refund should contact an administrator and provide valid proof of guardianship and payment records. The Team reserves the right to refuse a refund, and any negotiated refund is capped at RMB 200 per transaction.</p>
<hr/>
<h2>Chapter 7: Violations</h2>
<p><strong>7.1</strong> If you use a sponsorship title to deliberately violate the Terms of Service, exploit a refund loophole, or spread false statements, the Team may revoke the title, ban the account, and publicly announce the action without issuing a refund.</p>
<hr/>
<h2>Chapter 8: Changes to These Terms</h2>
<p><strong>8.1</strong> The Team reserves the right to amend this agreement as operational needs change. Revised terms will be posted in group announcements or on the server. Continuing to contribute constitutes acceptance of the changes.</p>
<hr/>
<h2>Chapter 9: Governing Law and Jurisdiction</h2>
<p><strong>9.1</strong> The Team reserves the right to interpret this agreement.</p>
<p><strong>9.2</strong> If a dispute arises, both parties should seek an amicable resolution rather than resorting to hostile language.</p>
`,P=n(`<aside class=docs-index><button class="pill toggle-toc"aria-controls=toc><!$><!/><!$><!/> · <!$><!/></button><nav class=toc id=toc><!$><!/><a class=mt-4 href=/index.html><!$><!/><!$><!/>`),F=n(`<a><!$><!/><!$><!/>`),I=n(`<div class=updates-list>`),L=n(`<div><strong></strong><p>`),R=n(`<div class="flex flex-wrap gap-3 mb-7"><button class="pill small"><!$><!/><!$><!/><!$><!/></button><a class="pill small"href=https://obsproject.com/download target=_blank rel=noopener><!$><!/><!$><!/></a><div class="flex flex-wrap gap-2 w-full">`),z=n(`<a class="pill small"target=_blank rel=noopener><!$><!/><!$><!/>`),B=n(`<div class="wrap docs-page"><header class=text-center><h1 class=heading></h1><p class=section-intro></p></header><div class=docs-body><!$><!/><article class=min-w-0><!$><!/><div class="text-sm leading-7 my-10 text-muted"><p><!$><!/><!$><!/></p><p><!$><!/>1104679773<!$><!/>758633338 · <!$><!/><a href=mailto:Feedback@4u4n.fun>Feedback@4u4n.fun</a></p><p>`),V=n(`<div class=reading><!$><!/><div>`),H=n(`<section class="card chapter"data-reveal><header><div class="flex items-center gap-2 text-accent text-sm"><!$><!/><!$><!/></div><h2></h2><p class=text-muted></p></header><!$><!/>`),U=n(`<blockquote>Showing the English version because the agreement has not yet been translated into the selected language.`);function W(){let{t,active:n}=b(),[l,u]=r(!1);var p=m(P),g=p.firstChild,y=g.firstChild,[x,C]=s(y.nextSibling),w=x.nextSibling,[T,E]=s(w.nextSibling),D=T.nextSibling.nextSibling,[O,k]=s(D.nextSibling),A=g.nextSibling,j=A.firstChild,[M,N]=s(j.nextSibling),I=M.nextSibling,L=I.firstChild,[R,z]=s(L.nextSibling),B=R.nextSibling,[V,H]=s(B.nextSibling);return g._$$click=()=>u(e=>!e),f(g,e(S,{name:`menu`}),x,C),f(g,_(()=>t(`docs_nav_label`)),T,E),f(g,_(()=>t(`docs_nav_`+(v.find(e=>e.id===n())?.key??`announce`))),O,k),f(A,e(d,{each:v,children:r=>(()=>{var l=m(F),d=l.firstChild,[p,g]=s(d.nextSibling),v=p.nextSibling,[y,b]=s(v.nextSibling),x=c();return l._$$click=()=>u(!1),f(l,e(S,{get name(){return r.icon},size:17}),p,g),f(l,_(()=>t(`docs_nav_`+r.key)),y,b),o(()=>({e:`#`+r.id,t:r.id===n()?`location`:void 0}),({e,t},n)=>{e!==n?.e&&a(l,`href`,e),t!==n?.t&&a(l,`aria-current`,t),i(l,x)}),h(),l})()}),M,N),i(I),f(I,e(S,{name:`back`,size:17}),R,z),f(I,_(()=>t(`docs_back`)),V,H),o(()=>({e:l()?`true`:`false`,t:t(`docs_title`),a:l()?`yes`:`no`}),({e,t,a:n},r)=>{e!==r?.e&&a(g,`aria-expanded`,e),t!==r?.t&&a(A,`aria-label`,t),n!==r?.a&&a(A,`data-open`,n)}),h(),p}function G(){let{t}=b();var n=m(I);return f(n,e(d,{each:[[`dec_date`,`dec_bedwars`],[`sep_date`,`sep_titles`],[`item1_date`,`item1`]],children:e=>(()=>{var n=m(L),r=n.firstChild,i=r.nextSibling;return f(r,_(()=>t(`docs_updates_`+e[0]))),f(i,_(()=>t(`docs_updates_`+e[1]))),n})()})),n}function K(){let{t,lang:n}=b(),[l,u]=r(!1);return[(()=>{var n=m(R),r=n.firstChild,p=r.firstChild,[g,v]=s(p.nextSibling),y=g.nextSibling,[b,x]=s(y.nextSibling),C=b.nextSibling,[w,T]=s(C.nextSibling),E=r.nextSibling,D=E.firstChild,[O,k]=s(D.nextSibling),A=O.nextSibling,[j,M]=s(A.nextSibling),N=E.nextSibling;return r._$$click=()=>u(e=>!e),f(r,e(S,{name:`download`,size:16}),g,v),f(r,_(()=>t(`docs_appeal_dl_hash`)),b,x),f(r,e(S,{name:`down`,size:14}),w,T),i(E),f(E,_(()=>t(`docs_appeal_dl_obs`)),O,k),f(E,e(S,{name:`external`,size:14}),j,M),f(N,e(d,{each:[[`linux`,`linux-cli`],[`win_cli`,`win-cli`],[`win_gui`,`win-gui`]],children:n=>(()=>{var r=m(z),l=r.firstChild,[u,d]=s(l.nextSibling),p=u.nextSibling,[h,g]=s(p.nextSibling),v=c();return f(r,_(()=>t(`docs_appeal_hash_`+n[0])),u,d),f(r,e(S,{name:`external`,size:14}),h,g),o(()=>`https://github.com/We-are-Starlight-Chaser/HashGetter/releases/download/v1.0.0/`+n[1]+`-x64.7z`,e=>{a(r,`href`,e),i(r,v)}),r})()})),o(()=>({e:l()?`true`:`false`,t:!l()}),({e,t},n)=>{e!==n?.e&&a(r,`aria-expanded`,e),t!==n?.t&&a(N,`hidden`,t)}),h(),n})(),e(E,{get text(){return n()===`en`?k:O}})]}function q(){let{t:n,lang:r}=b();var c=m(B),p=c.firstChild,h=p.firstChild,y=h.nextSibling,x=p.nextSibling,C=x.firstChild,[O,k]=s(C.nextSibling),P=O.nextSibling,F=P.firstChild,[I,L]=s(F.nextSibling),R=I.nextSibling.firstChild,z=R.firstChild,[q,J]=s(z.nextSibling),Y=q.nextSibling,[ee,te]=s(Y.nextSibling),X=R.nextSibling,ne=X.firstChild,[Z,re]=s(ne.nextSibling),ie=Z.nextSibling.nextSibling,[Q,ae]=s(ie.nextSibling),oe=Q.nextSibling.nextSibling,[$,se]=s(oe.nextSibling),ce=$.nextSibling,le=X.nextSibling;return f(h,_(()=>n(`docs_title`))),f(y,_(()=>n(`docs_updated`))),f(x,e(W,{}),O,k),f(P,e(d,{each:v,children:i=>(()=>{var c=m(H),d=c.firstChild,p=d.firstChild,h=p.firstChild,[v,y]=s(h.nextSibling),b=v.nextSibling,[x,C]=s(b.nextSibling),O=p.nextSibling,k=O.nextSibling,P=d.nextSibling,[F,I]=s(P.nextSibling);return f(p,e(S,{get name(){return i.icon},size:16}),v,y),f(p,_(()=>n(`docs_`+(i.id===`sponsorship`?`terms`:i.key)+`_badge`)),x,C),f(O,_(()=>n(`docs_`+i.key+`_title`))),f(k,_(()=>n(`docs_`+i.key+`_sub`))),f(c,e(t,{get children(){return[e(u,{get when(){return i.id===`announcement`},get children(){return e(D,{})}}),e(u,{get when(){return i.id===`updates`},get children(){return e(G,{})}}),e(u,{get when(){return i.id===`help`},get children(){return e(T,{docs:!0})}}),e(u,{get when(){return i.id===`moderator`},get children(){return e(w,{})}}),e(u,{get when(){return i.id===`appeal`},get children(){return e(K,{})}}),e(u,{get when(){return i.id===`terms`},get children(){return e(E,{get text(){return r()===`en`?j:A}})}}),e(u,{get when(){return i.id===`sponsorship`},get children(){var e=m(V),t=e.firstChild,[n,i]=s(t.nextSibling),c=n.nextSibling;return f(e,_((()=>{var e=l(()=>r()!==`zh`&&r()!==`en`);return()=>e()?m(U):void 0})()),n,i),o(()=>({e:r()===`zh`?`zh-CN`:`en`,t:r()===`zh`?M:N}),({e:t,t:n},r)=>{t!==r?.e&&a(e,`lang`,t),n!==r?.t&&g(c,`innerHTML`,n)}),e}})]}}),F,I),o(()=>({e:i.id,t:i.id+`-title`}),({e,t},n)=>{e!==n?.e&&a(c,`id`,e),t!==n?.t&&a(O,`id`,t)}),c})()}),I,L),f(R,_(()=>n(`docs_footer1`)),q,J),f(R,_(()=>n(`docs_footer1_text`)),ee,te),f(X,_(()=>n(`docs_footer2`)),Z,re),f(X,_(()=>n(`docs_footer2_text`)),Q,ae),f(X,_(()=>n(`docs_footer3`)),$,se),i(ce),f(le,_(()=>n(`docs_footer_cr`))),c}function J(){let t=C(`docs_page_title`);return e(x,{value:t,get children(){return e(y,{docs:!0,get children(){return e(q,{})}})}})}p([`click`]);export{J as component};