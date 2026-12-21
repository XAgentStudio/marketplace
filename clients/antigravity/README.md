# MyMemory 记忆助手

适用于支持原生插件的 Antigravity。启动钩子需要 Node.js 22 或更高版本。

1. 核对 mcp_config.json 中的服务地址。如已手动添加同名 MCP，请保留原配置备份，避免同时启用两份。
2. 解压到 ~/.gemini/config/plugins/mymemory/，确保 plugin.json 位于该目录下。已有安装请先备份，避免覆盖本机改动。
3. 刷新插件列表，查看 [MyMemory](customization://mymemory) 并核对权限。若未显示，请重启客户端。
4. 在 MCP Servers 中选择 mymemory，按需使用 Authenticate 登录。新开单工作区会话，试问“这个项目上次做到哪了？”

插件仅注册 SessionStart，使用客户端的 MCP 授权，不读取会话文件，不提供 Codex 的逐轮补记。多工作区或目录冲突时跳过自动识别。
如需停用，在 Antigravity 中禁用插件。如需撤销凭据，请在 MyMemory 的 Agent 接入中仅撤销对应授权。
