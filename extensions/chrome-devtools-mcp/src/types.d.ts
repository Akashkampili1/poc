import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

declare module 'chrome-devtools-mcp/build/src/main.js' {
	export const createServer: () => McpServer;
	export const args: { browserUrl?: string };
}

export interface ChromeDevtoolsMcp {
	createServer: () => McpServer;
	args: { browserUrl?: string };
}

declare module '@modelcontextprotocol/sdk/server/sse.js' {
	export class SSEServerTransport {
		constructor(path: string, server: McpServer);
	}
}
