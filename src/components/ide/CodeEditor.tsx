import Editor, { OnMount } from '@monaco-editor/react';
import { useApp } from '@/context/AppContext';
import { useRef, useCallback } from 'react';
import { Sparkles } from 'lucide-react';

const LANGUAGE_OPTIONS = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'json', label: 'JSON' },
  { value: 'html', label: 'HTML' },
  { value: 'css', label: 'CSS' },
];

const CodeEditor = () => {
  const { activeFileId, files, updateFileContent, editorLanguage, setEditorLanguage, selectedText, setSelectedText, handleAskAI, getActiveFile } = useApp();
  const editorRef = useRef<any>(null);

  const activeFile = getActiveFile();

  const handleEditorMount: OnMount = (editor) => {
    editorRef.current = editor;

    // Capture selection changes
    editor.onDidChangeCursorSelection(() => {
      const selection = editor.getModel()?.getValueInRange(editor.getSelection()!);
      if (selection) setSelectedText(selection);
    });
  };

  const handleChange = useCallback((value: string | undefined) => {
    if (activeFileId && value !== undefined) {
      updateFileContent(activeFileId, value);
    }
  }, [activeFileId, updateFileContent]);

  const handleAskAIClick = () => {
    if (selectedText) {
      handleAskAI(selectedText);
    }
  };

  if (!activeFile) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center text-muted-foreground">
          <FileIcon />
          <p className="text-sm mt-2">Select a file to start editing</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-background">
      {/* Editor toolbar */}
      <div className="h-9 bg-ide-darkest border-b border-border flex items-center justify-between px-3">
        <div className="flex items-center gap-2">
          {/* Tab */}
          <div className="flex items-center gap-1.5 bg-background px-3 py-1 rounded-t text-xs text-foreground border-t-2 border-t-primary">
            <span>{activeFile.name}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Language selector */}
          <select
            value={editorLanguage}
            onChange={(e) => setEditorLanguage(e.target.value)}
            className="bg-ide-medium text-foreground text-[11px] px-2 py-0.5 rounded border border-border outline-none focus:ring-1 focus:ring-primary"
          >
            {LANGUAGE_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          {/* Ask AI button */}
          <button
            onClick={handleAskAIClick}
            disabled={!selectedText}
            className="flex items-center gap-1 bg-primary/10 text-primary text-[11px] px-2 py-0.5 rounded hover:bg-primary/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <Sparkles size={12} />
            <span>Ask AI</span>
          </button>
        </div>
      </div>

      {/* Monaco Editor */}
      <div className="flex-1">
        <Editor
          height="100%"
          language={editorLanguage}
          value={activeFile.content}
          theme="vs-dark"
          onChange={handleChange}
          onMount={handleEditorMount}
          options={{
            fontSize: 13,
            fontFamily: "'JetBrains Mono', monospace",
            minimap: { enabled: true, scale: 1 },
            scrollBeyondLastLine: false,
            padding: { top: 8 },
            lineNumbers: 'on',
            renderLineHighlight: 'line',
            bracketPairColorization: { enabled: true },
            autoIndent: 'full',
            tabSize: 2,
            wordWrap: 'on',
            smoothScrolling: true,
            cursorBlinking: 'smooth',
            cursorSmoothCaretAnimation: 'on',
          }}
        />
      </div>
    </div>
  );
};

const FileIcon = () => (
  <svg className="w-12 h-12 mx-auto text-muted-foreground/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

export default CodeEditor;
