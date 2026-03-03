import Editor, { OnMount } from '@monaco-editor/react';
import { useApp } from '@/context/AppContext';
import { useRef, useCallback } from 'react';
import { Sparkles, X } from 'lucide-react';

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
    if (selectedText) handleAskAI(selectedText);
  };

  if (!activeFile) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background h-full">
        <div className="text-center text-muted-foreground/40">
          <FileIcon />
          <p className="text-sm mt-3 font-light">Select a file to start editing</p>
          <p className="text-xs mt-1 text-muted-foreground/25">or create a new file from the toolbar</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-background h-full">
      {/* Tab bar */}
      <div className="h-9 bg-ide-darkest flex items-center justify-between px-2 border-b border-border/40">
        <div className="flex items-center">
          {/* Active tab */}
          <div className="flex items-center gap-1.5 bg-background px-3 py-1.5 text-[12px] text-foreground/90 border-t-[2px] border-t-primary rounded-t-sm relative">
            <span className="font-medium">{activeFile.name}</span>
            <X size={12} className="text-muted-foreground/40 hover:text-foreground cursor-pointer ml-1 transition-colors" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Language selector */}
          <select
            value={editorLanguage}
            onChange={(e) => setEditorLanguage(e.target.value)}
            className="bg-ide-medium/50 text-muted-foreground text-[10px] px-2 py-1 rounded border border-border/40 outline-none focus:ring-1 focus:ring-primary/50 hover:text-foreground transition-colors cursor-pointer"
          >
            {LANGUAGE_OPTIONS.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          {/* Ask AI button */}
          <button
            onClick={handleAskAIClick}
            disabled={!selectedText}
            className="flex items-center gap-1 bg-primary/10 text-primary text-[10px] px-2.5 py-1 rounded-md hover:bg-primary/20 disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-150 active:scale-[0.97]"
          >
            <Sparkles size={11} />
            <span className="font-medium">Ask AI</span>
          </button>
        </div>
      </div>

      {/* Monaco Editor */}
      <div className="flex-1 min-h-0">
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
            fontLigatures: true,
            minimap: { enabled: true, scale: 1, renderCharacters: false },
            scrollBeyondLastLine: false,
            padding: { top: 12, bottom: 12 },
            lineNumbers: 'on',
            renderLineHighlight: 'line',
            bracketPairColorization: { enabled: true },
            autoIndent: 'full',
            tabSize: 2,
            wordWrap: 'on',
            smoothScrolling: true,
            cursorBlinking: 'smooth',
            cursorSmoothCaretAnimation: 'on',
            lineHeight: 20,
            letterSpacing: 0.3,
            scrollbar: {
              verticalScrollbarSize: 6,
              horizontalScrollbarSize: 6,
              verticalSliderSize: 6,
            },
          }}
        />
      </div>
    </div>
  );
};

const FileIcon = () => (
  <svg className="w-14 h-14 mx-auto text-muted-foreground/15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

export default CodeEditor;
