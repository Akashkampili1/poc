import * as vscode from 'vscode';

export class ChromeDevtoolsMcpOutputChannel {
	private static instance: vscode.OutputChannel;

	public static getInstance(): vscode.OutputChannel {
		if (!ChromeDevtoolsMcpOutputChannel.instance) {
			this.instance = vscode.window.createOutputChannel(
				'Chrome DevTools MCP',
				{ log: true },
			);
		}
		return this.instance;
	}
}
