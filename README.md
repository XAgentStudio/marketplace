# XAgentStudio Marketplace

## MyMemory 记忆助手 · v0.40.0

在对话中管理项目记忆、待办和工作接续。需要 Node.js 22 或更新版本，以及你自己的 MyMemory 服务。

本仓库的插件连接 `http://localhost:3400/mcp`。请先确认该地址是你的服务，再通过客户端完成授权。使用 NAS 或远程服务时，请从该服务的「MCP 与插件接入」下载匹配地址的插件包，确保 MCP 和 Hook 连接同一实例。已有接入时请避免重复安装。

### Codex

```sh
codex plugin marketplace add XAgentStudio/marketplace
codex plugin add mymemory@xagentstudio
```

### Claude Code

```sh
claude plugin marketplace add XAgentStudio/marketplace
claude plugin install mymemory@xagentstudio
```

### 其他客户端

克隆仓库后按对应目录中的说明安装。

- [Antigravity](clients/antigravity/README.md)
- [Cursor](clients/cursor/README.md)
- [OpenCode](clients/opencode/README.md)

安装前检查插件脚本和所需权限。完整会话上传默认关闭。智能任务整理由 MyMemory 服务端控制，可按项目关闭。
