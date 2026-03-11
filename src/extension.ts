import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  const disposable = vscode.commands.registerCommand('extension.addNumbers', async () => {
    const firstInput = await vscode.window.showInputBox({
      prompt: 'Enter the first number',
      placeHolder: 'e.g. 5'
    });

    if (firstInput === undefined) {
      return;
    }

    const secondInput = await vscode.window.showInputBox({
      prompt: 'Enter the second number',
      placeHolder: 'e.g. 3'
    });

    if (secondInput === undefined) {
      return;
    }

    const a = Number(firstInput);
    const b = Number(secondInput);

    if (Number.isNaN(a) || Number.isNaN(b)) {
      vscode.window.showErrorMessage('Please enter valid numbers.');
      return;
    }

    const sum = a + b;
    vscode.window.showInformationMessage(`The sum of ${a} and ${b} is ${sum}.`);
  });

  context.subscriptions.push(disposable);
}

export function deactivate() {}

