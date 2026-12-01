import * as path from 'path';
import * as vscode from 'vscode';
import {
    LanguageClient,
    LanguageClientOptions,
    ServerOptions,
    TransportKind
} from 'vscode-languageclient/node';

let client: LanguageClient | undefined;

export async function activate(context: vscode.ExtensionContext): Promise<void> {
    const config = vscode.workspace.getConfiguration('axyon');

    // Find the server executable
    let serverPath = config.get<string>('server.path');
    if (!serverPath) {
        serverPath = await findServerBinary(context);
    }

    if (!serverPath) {
        vscode.window.showWarningMessage(
            'AXYON language server not found. Install axyon-ls or set axyon.server.path'
        );
        return;
    }

    // Server options
    const serverOptions: ServerOptions = {
        run: {
            command: serverPath,
            transport: TransportKind.stdio
        },
        debug: {
            command: serverPath,
            transport: TransportKind.stdio,
            options: {
                env: { ...process.env, RUST_LOG: 'debug' }
            }
        }
    };

    // Client options
    const clientOptions: LanguageClientOptions = {
        documentSelector: [{ scheme: 'file', language: 'axyon' }],
        synchronize: {
            fileEvents: vscode.workspace.createFileSystemWatcher('**/*.axpy')
        },
        outputChannelName: 'AXYON Language Server'
    };

    // Create and start the client
    client = new LanguageClient(
        'axyon',
        'AXYON Language Server',
        serverOptions,
        clientOptions
    );

    // Register commands
    context.subscriptions.push(
        vscode.commands.registerCommand('axyon.restartServer', async () => {
            if (client) {
                await client.restart();
                vscode.window.showInformationMessage('AXYON language server restarted');
            }
        }),
        vscode.commands.registerCommand('axyon.showServerLogs', () => {
            if (client) {
                client.outputChannel.show();
            }
        })
    );

    // Start the client
    await client.start();
}

export async function deactivate(): Promise<void> {
    if (client) {
        await client.stop();
    }
}

/**
 * Find the axyon-ls binary
 */
async function findServerBinary(context: vscode.ExtensionContext): Promise<string | undefined> {
    // 1. Check bundled binary in extension
    const bundledPath = context.asAbsolutePath(
        path.join('server', process.platform === 'win32' ? 'axyon-ls.exe' : 'axyon-ls')
    );

    try {
        await vscode.workspace.fs.stat(vscode.Uri.file(bundledPath));
        return bundledPath;
    } catch {
        // Bundled binary not found
    }

    // 2. Check if axyon-ls is in PATH
    const { exec } = require('child_process');
    const which = process.platform === 'win32' ? 'where' : 'which';

    return new Promise((resolve) => {
        exec(`${which} axyon-ls`, (error: Error | null, stdout: string) => {
            if (error) {
                resolve(undefined);
            } else {
                resolve(stdout.trim().split('\n')[0]);
            }
        });
    });
}
