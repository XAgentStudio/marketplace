# MyMemory 记忆助手 v0.40.0

首次安装前核对服务地址和包内脚本，准备 Node.js 22 或以上版本。已有 MyMemory MCP 时请改用「引导安装」只补齐缺少的组件，避免重复连接、钩子或技能。先备份自己修改过的文件。

- 服务地址为 `http://localhost:3400/mcp`，请确认是本人使用的 MyMemory 服务。建议通过受信任的 HTTPS 连接使用。
- 包内没有令牌。通过客户端完成 OAuth 授权。若连接地址变化，请从正确的服务重新取得此包，避免 MCP 与钩子连接到不同服务。

## OpenCode

把 plugins/mymemory.js 和 skills/mymemory-assistant/SKILL.md 按相对目录放进 ~/.config/opencode/ 或项目的 .opencode/ 目录。将 opencode.json 中的 mcp.mymemory 项合并进同一位置的现有配置，保留其他服务和设置。使用自动发现，不再重复添加插件路径。

重启客户端，在受信任的工作区启用插件，用 opencode mcp auth mymemory 完成连接。支持使用 server() 的 V1（1.18.29 及以上）和使用 setup() 的 V2。V1 在 session.idle 时处理宿主明确提供的摘要或转录，V2 仅通过 context 事件加载开场。

## 自动更新

从 v0.19.0 起，启用启动钩子后，新会话会检查同一服务上的签名包，同时更新 Hook 逻辑和 Skill 正文。仅使用 OAuth 也可更新。新版正文由启动钩子载入，插件目录和宿主显示的版本号会保留。离线沿用本机可用版本，申请新权限时需先确认。可在启动脚本后加 --component-status 查看本机版本，或设置 MYMEMORY_AUTO_UPDATE=off 暂停检查。

## 工作区与隐私

有读写权限时，新版启动钩子默认识别未绑定的 Git 仓库和常见项目根目录，按工作区标识创建或复用项目并首次绑定。首次接入会从 README、技术栈声明和规划等项目资料提取介绍与上下文摘要，排除本机路径、仓库地址和密钥。再次打开已绑定的项目时，按服务端提示仅补全缺失的介绍和项目背景。已启用 v0.20.0 组件的客户端沿用 workspace:context 权限。设置 MYMEMORY_PROJECT_CONTEXT=off 可关闭建项资料采集和旧项目补全。仅使用 MCP 登录时，由 Agent 按启动提示完成操作，需要本机命令权限。设置 MYMEMORY_AUTO_PROJECT=off 可关闭。已有绑定优先，相似项目不会自动合并。

需要手动核对或绑定时，在项目根目录运行以下命令，替换插件路径与自己的项目地址。若已绑定，请先核对原来的映射，避免改绑。

```
node "<解压目录>/hooks/mymemory-session-start.mjs" --status
node "<解压目录>/hooks/mymemory-session-start.mjs" --bind 用户名/项目
```

MCP 授权不会把令牌交给本地钩子。未配置独立令牌时，开场提示由 Agent 调用 get_context。要让钩子直接加载开场，可在本机客户端环境设置 MYMEMORY_TOKEN，限制到所需项目和权限。不要将密钥写入插件或发到聊天中。

自动上传默认关闭。明确同意并设置 MYMEMORY_UPLOAD_MODE 后才会启用。summary 仅使用宿主给出的摘要，full 仅使用宿主直接传入的转录。宿主只给路径或会话标识时不会读取文件或上传内容。工作区映射保存在 ~/.mymemory/workspaces.json。
