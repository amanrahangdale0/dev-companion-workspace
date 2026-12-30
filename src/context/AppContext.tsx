import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

// --- Types ---
export interface FileItem {
  id: string;
  name: string;
  language: string;
  content: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface AppState {
  files: FileItem[];
  activeFileId: string | null;
  chatMessages: ChatMessage[];
  selectedText: string;
  editorLanguage: string;
}

interface AppContextValue extends AppState {
  setActiveFile: (id: string) => void;
  updateFileContent: (id: string, content: string) => void;
  addFile: (name: string, language?: string) => void;
  addChatMessage: (role: 'user' | 'assistant', content: string) => void;
  setSelectedText: (text: string) => void;
  setEditorLanguage: (lang: string) => void;
  getActiveFile: () => FileItem | undefined;
  // Future: backend/API placeholders
  handleAskAI: (selectedCode: string) => void;
  sendMessageToAI: (message: string) => void;
  openFile: () => void;
  saveFile: () => void;
}

// --- Mock data ---
const MOCK_FILES: FileItem[] = [
  {
    id: '1',
    name: 'main.py',
    language: 'python',
    content: `# Dev Companion - Main Entry Point\n\ndef main():\n    print("Hello from Dev Companion!")\n    # TODO: Initialize application\n    setup_environment()\n    run_pipeline()\n\ndef setup_environment():\n    """Configure the development environment."""\n    pass\n\ndef run_pipeline():\n    """Execute the main processing pipeline."""\n    pass\n\nif __name__ == "__main__":\n    main()\n`,
  },
  {
    id: '2',
    name: 'index.js',
    language: 'javascript',
    content: `// Dev Companion - JavaScript Module\n\nconst express = require('express');\nconst app = express();\n\napp.get('/', (req, res) => {\n  res.json({ status: 'Dev Companion Running' });\n});\n\napp.listen(3000, () => {\n  console.log('Server running on port 3000');\n});\n`,
  },
  {
    id: '3',
    name: 'App.java',
    language: 'java',
    content: `// Dev Companion - Java Application\n\npublic class App {\n    public static void main(String[] args) {\n        System.out.println("Dev Companion initialized");\n        \n        // TODO: Connect to AI backend\n        AIService service = new AIService();\n        service.initialize();\n    }\n}\n\nclass AIService {\n    public void initialize() {\n        // Future: API integration point\n    }\n}\n`,
  },
  {
    id: '4',
    name: 'config.json',
    language: 'json',
    content: `{\n  "appName": "Dev Companion",\n  "version": "0.1.0",\n  "ai": {\n    "provider": "openai",\n    "model": "gpt-4",\n    "endpoint": "https://api.example.com/v1"\n  },\n  "editor": {\n    "theme": "vs-dark",\n    "fontSize": 14,\n    "tabSize": 2\n  }\n}\n`,
  },
];

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [files, setFiles] = useState<FileItem[]>(MOCK_FILES);
  const [activeFileId, setActiveFileId] = useState<string | null>('1');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Welcome to Dev Companion! I\'m your AI assistant. Select code and click "Ask AI" or type a question below.',
      timestamp: new Date(),
    },
  ]);
  const [selectedText, setSelectedText] = useState('');
  const [editorLanguage, setEditorLanguage] = useState('python');

  const setActiveFile = useCallback((id: string) => {
    setActiveFileId(id);
    const file = files.find(f => f.id === id);
    if (file) setEditorLanguage(file.language);
  }, [files]);

  const updateFileContent = useCallback((id: string, content: string) => {
    setFiles(prev => prev.map(f => f.id === id ? { ...f, content } : f));
  }, []);

  const addFile = useCallback((name: string, language = 'javascript') => {
    const newFile: FileItem = {
      id: Date.now().toString(),
      name,
      language,
      content: `// ${name}\n// Created in Dev Companion\n`,
    };
    setFiles(prev => [...prev, newFile]);
    setActiveFileId(newFile.id);
    setEditorLanguage(language);
  }, []);

  const addChatMessage = useCallback((role: 'user' | 'assistant', content: string) => {
    setChatMessages(prev => [...prev, {
      id: Date.now().toString(),
      role,
      content,
      timestamp: new Date(),
    }]);
  }, []);

  const getActiveFile = useCallback(() => {
    return files.find(f => f.id === activeFileId);
  }, [files, activeFileId]);

  // --- Future Backend/API Placeholders ---

  const handleAskAI = useCallback((selectedCode: string) => {
    // Future: call backend API with selected code
    console.log('[Dev Companion] Ask AI about selection:', selectedCode);
    addChatMessage('user', `Explain this code:\n\`\`\`\n${selectedCode}\n\`\`\``);
    // Future: Replace with actual API call
    setTimeout(() => {
      addChatMessage('assistant', 'AI analysis will be available when the backend is connected. The selected code has been logged for review.');
    }, 500);
  }, [addChatMessage]);

  const sendMessageToAI = useCallback((message: string) => {
    // Future: call AI API endpoint
    console.log('[Dev Companion] Send to AI:', message);
    addChatMessage('user', message);
    // Future: Replace echo with actual API response
    setTimeout(() => {
      addChatMessage('assistant', `Echo: "${message}"\n\n_AI response will appear here when connected to backend._`);
    }, 300);
  }, [addChatMessage]);

  const openFile = useCallback(() => {
    // Future: window.api.openFile() via Electron IPC
    console.log('[Dev Companion] Open file dialog - IPC placeholder');
    // Future: Integrate with Electron's dialog.showOpenDialog
  }, []);

  const saveFile = useCallback(() => {
    // Future: window.api.saveFile() via Electron IPC
    console.log('[Dev Companion] Save file - IPC placeholder');
    const activeFile = getActiveFile();
    if (activeFile) {
      console.log('[Dev Companion] Saving:', activeFile.name, activeFile.content.length, 'chars');
    }
  }, [getActiveFile]);

  return (
    <AppContext.Provider value={{
      files, activeFileId, chatMessages, selectedText, editorLanguage,
      setActiveFile, updateFileContent, addFile, addChatMessage,
      setSelectedText, setEditorLanguage, getActiveFile,
      handleAskAI, sendMessageToAI, openFile, saveFile,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
