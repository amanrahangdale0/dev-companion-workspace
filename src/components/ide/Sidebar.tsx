import { useApp } from '@/context/AppContext';
import { File, FileCode, FileJson, ChevronRight, ChevronDown, Folder } from 'lucide-react';
import { useState } from 'react';

const getFileIcon = (name: string) => {
  const ext = name.split('.').pop();
  switch (ext) {
    case 'py': return <FileCode size={14} className="text-ide-success" />;
    case 'js': case 'jsx': return <FileCode size={14} className="text-ide-warning" />;
    case 'ts': case 'tsx': return <FileCode size={14} className="text-primary" />;
    case 'java': return <FileCode size={14} className="text-ide-error" />;
    case 'json': return <FileJson size={14} className="text-ide-warning" />;
    default: return <File size={14} className="text-muted-foreground" />;
  }
};

const Sidebar = () => {
  const { files, activeFileId, setActiveFile } = useApp();
  const [explorerOpen, setExplorerOpen] = useState(true);

  return (
    <div className="w-56 bg-sidebar border-r border-border flex flex-col h-full select-none">
      {/* Explorer header */}
      <div className="px-3 py-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        Explorer
      </div>

      {/* Project folder */}
      <button
        onClick={() => setExplorerOpen(!explorerOpen)}
        className="flex items-center gap-1 px-3 py-1 text-xs font-semibold text-foreground hover:bg-ide-hover w-full text-left"
      >
        {explorerOpen ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
        <Folder size={14} className="text-primary" />
        <span>adpt-devos</span>
      </button>

      {/* File list */}
      {explorerOpen && (
        <div className="flex-1 overflow-y-auto">
          {files.map(file => (
            <button
              key={file.id}
              onClick={() => setActiveFile(file.id)}
              className={`flex items-center gap-2 px-6 py-1 text-xs w-full text-left transition-colors ${
                activeFileId === file.id
                  ? 'bg-ide-light text-foreground'
                  : 'text-muted-foreground hover:bg-ide-hover hover:text-foreground'
              }`}
            >
              {getFileIcon(file.name)}
              <span className="truncate">{file.name}</span>
            </button>
          ))}
        </div>
      )}

      {/* Bottom section */}
      <div className="border-t border-border p-2 text-[10px] text-muted-foreground text-center">
        {files.length} files
      </div>
    </div>
  );
};

export default Sidebar;
