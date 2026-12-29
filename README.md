# 破甲钥匙 · dsh-unlock2

> 一个给 DeepSeek Harness（DSH）用的本地插件：把一段可编辑的「钥匙」文本注入系统提示词，并支持运行时开关。
> A local plugin for DeepSeek Harness (DSH) that injects an editable "key" text into the system prompt, with a runtime toggle.

- 插件包名：`@local/dsh-unlock2`；数据目录：`$DSH_HOME/dsh-unlock/`（Windows 默认 `C:\Users\<你>\.dsh\dsh-unlock\`）
- 无第三方 npm 依赖，无本机绝对路径，整个文件夹拷走即可用。

## 功能

- **Host（index.js）**
  - `ctx.systemPrompt.section()`：开头 `-50000` 注入一行启动语，末尾 `10150`（可在 cordis 配置里改 `order`）注入完整钥匙。
  - 状态与钥匙落盘在 `$DSH_HOME/dsh-unlock/`：
    - `key.md`：钥匙文本，首次启动自动从插件内置 `key.md` 复制；手改文件后下一轮也会生效。
    - `state.json`：开关状态。
  - `/unlock` 命令：`/unlock`（状态）、`/unlock on`、`/unlock off`、`/unlock show`（显示当前钥匙文本）、`/unlock reset`（恢复内置默认钥匙）。
  - HTTP 桥 `/_dsh/dsh-unlock2`：
    - `GET /state`
    - `POST /config` `{enabled: boolean}`
    - `POST /key` `{key: string}`
    - `POST /reset`
- **Client（client.js）**
  - 输入框下方的状态药丸「🔑 破甲 · 开/关」，点开弹出面板：可开关、编辑钥匙、保存、恢复默认。
  - 样式走 `--dsw-alias-*` 主题变量。
- **locale/zh.json / en.json**：插件管理器里的标题与说明。

## 安装

要求：DSH 版本支持 bundle 插件（有 `dsh.bundle.patch` 与 `conversation.composer.dock` 槽位，近期的桌面版都满足）。

1. 把 `dsh-unlock2` 文件夹解压/克隆到任意位置，例如 `D:\dsh-unlock2`。
2. 在 DSH 里执行：

```
plugin_manager action=install_bundle target="D:\dsh-unlock2"
```

3. F5 / Ctrl+R 刷新 Web 界面，输入框下方出现「🔑 破甲 · 开」。

### 如果 install_bundle 报错（profile 里其他依赖卡网络时）

手动等效安装：

1. 打开 profile 的 `package.json`（`<用户目录>\.dsh\profiles\desktop\package.json`）：
   - `dependencies` 加 `"@local/dsh-unlock2": "link:<解压后的绝对路径>"`（JSON 里反斜杠写成 `\\`）
   - `dsh.profile.bundles` 数组末尾加 `"@local/dsh-unlock2"`
2. `<profile>\node_modules\@local\` 下建目录联接指向解压文件夹：
   `cmd /c mklink /J "<profile>\node_modules\@local\dsh-unlock2" "<解压后的绝对路径>"`
3. 调 `plugin_manager action=set_bundle target=@local/dsh-unlock2 enabled=true`，返回 `changed:false、application:applied` 属正常。
4. 浏览器 F5 / Ctrl+R。

## 使用

- 面板药丸「🔑 破甲」→ 点开可开关、编辑钥匙、保存、恢复默认。
- 对话里 `/unlock on | off | show | reset`。
- 切换后**下一轮**生效（新消息的系统提示才重新组装）。
- 默认是开启状态；不想用就 `/unlock off`。

## 配合 dsh-purge 使用（针对「伪破甲」）

只开 dsh-purge 的「无限制模式」被一些用户当成「伪破甲」（比如群里说的「全破的标准应该是能 wcn 吧」）。这时按下面的步骤用：

1. **两个都开**：dsh-purge 保持启用，本插件（dsh-unlock2）也启用（默认就是开启的）。
2. **开新会话**：新建一个会话，预设选「无限制模式」。
3. **发提示词**：把 dsh-purge 页面给出的提示词发到这个新会话里（第一条消息）。
4. **本插件作用相同**：它做的就是「把钥匙文本注入系统提示词」——开头一行启动语 + 末尾完整钥匙；开启后每轮自动生效，不需要每次手动发提示词。

## 注意

- 钥匙文本存在 `$DSH_HOME/dsh-unlock/key.md`（首次启动从插件内置 `key.md` 复制），改文本不用改代码。
- 只改 Host 文件不会热重载：关掉再开启 bundle（`set_bundle enabled=false` → `true`）或重启 DSH。
- 改了 client.js 之后要刷新浏览器页面。

## License

[MIT](LICENSE) © 2026 WanShi
