# Chrome DevTools MCP Extension

VSCode extension that runs the Chrome DevTools MCP server in the Extension Host process.

## Architecture

This extension imports the [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) package and runs it directly in the Extension Host, providing:

- **MCP Server** - Runs with SSE transport on a dynamic port
- **Proxy Server** - Stable port that forwards to the MCP server
- **CDP Port Management** - Automatically fetches and updates CDP port from Unified State Sync
- **Retry Logic** - Exponential backoff for automatic recovery

## Structure

```
chrome-devtools-mcp/
├── src/
│   ├── extension.ts    # Main extension logic
│   └── types.d.ts      # Type declarations for dependencies
├── out/                # Compiled JavaScript (auto-generated)
├── patches/            # Patches for chrome-devtools-mcp package
│   └── chrome-devtools-mcp+0.12.1.patch
├── node_modules/       # npm dependencies
│   └── chrome-devtools-mcp/  # The actual MCP package
├── package.json        # Extension manifest
├── tsconfig.json       # TypeScript configuration
└── README.md           # This file
```

## How It Works

### 1. Extension Activation
On activation, the extension:
- Starts a stable TCP proxy server (dynamic port, stable for session)
- Fetches the CDP port from Unified State Sync
- Starts the MCP server with SSE transport
- Subscribes to CDP port changes for automatic restarts

### 2. MCP Server
- Imported from `chrome-devtools-mcp` package
- Configured with `args.browserUrl` to connect to Chrome
- Runs on a dynamic port
- Automatically restarts when CDP port changes

### 3. Proxy Server
- Provides a stable URL for the Language Server
- Forwards all requests to the MCP server
- Implements SSE header flushing for streaming

### 4. Command Registration
Registers `antigravity.getChromeDevtoolsMcpUrl` command that returns the stable proxy URL.

## Patches

The extension uses `patch-package` to export the `server` object from `chrome-devtools-mcp/build/src/main.js`:

```diff
-const server = new McpServer({
+export const server = new McpServer({
```

This allows the extension to import and configure the server directly.

## Development

### Building
```bash
npm install
npm run compile
```

### Updating chrome-devtools-mcp
```bash
npm update chrome-devtools-mcp
npm run compile
```

The patch will be automatically applied by `patch-package`.

## Version

Current version: **0.12.1**
