const vscode = require('vscode');

const TARGET_THEMES = new Set(['Leonic Light', 'Leon Light']);
const TARGET_LANGUAGES = new Set(['typescript', 'typescriptreact']);
const DECORATOR_COLOR = '#44b2d2';

function activate(context) {
  const decoratorDecoration = vscode.window.createTextEditorDecorationType({
    color: DECORATOR_COLOR
  });

  const updateEditor = (editor) => {
    if (!editor) {
      return;
    }

    if (!shouldDecorate(editor.document)) {
      editor.setDecorations(decoratorDecoration, []);
      return;
    }

    editor.setDecorations(decoratorDecoration, findDecoratorRanges(editor.document));
  };

  const updateVisibleEditors = () => {
    for (const editor of vscode.window.visibleTextEditors) {
      updateEditor(editor);
    }
  };

  context.subscriptions.push(
    decoratorDecoration,
    vscode.window.onDidChangeVisibleTextEditors(updateVisibleEditors),
    vscode.window.onDidChangeActiveTextEditor(updateEditor),
    vscode.workspace.onDidChangeTextDocument((event) => {
      for (const editor of vscode.window.visibleTextEditors) {
        if (editor.document === event.document) {
          updateEditor(editor);
        }
      }
    }),
    vscode.workspace.onDidChangeConfiguration((event) => {
      if (event.affectsConfiguration('workbench.colorTheme')) {
        updateVisibleEditors();
      }
    })
  );

  updateVisibleEditors();
}

function deactivate() {}

function shouldDecorate(document) {
  if (!TARGET_LANGUAGES.has(document.languageId)) {
    return false;
  }

  const colorTheme = vscode.workspace.getConfiguration('workbench').get('colorTheme');
  return TARGET_THEMES.has(colorTheme);
}

function findDecoratorRanges(document) {
  const ranges = [];
  const decoratorPattern = /^(\s*)@(\s*[A-Za-z_$][\w$]*(?:\s*\.\s*[A-Za-z_$][\w$]*)*)/;

  for (let lineNumber = 0; lineNumber < document.lineCount; lineNumber += 1) {
    const line = document.lineAt(lineNumber);
    const match = decoratorPattern.exec(line.text);

    if (!match) {
      continue;
    }

    const start = match[1].length;
    const end = start + 1 + match[2].length;
    ranges.push(new vscode.Range(lineNumber, start, lineNumber, end));
  }

  return ranges;
}

module.exports = {
  activate,
  deactivate
};
