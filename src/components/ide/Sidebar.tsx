import { useApp } from '@/context/AppContext';
import { File, FileCode, FileJson, ChevronRight, ChevronDown, Folder, Search } from 'lucide-react';
import { useState } from 'react';

const getFileIcon = (name: string) => {
  const ext = name.split('.').pop();
  switch (ext) {
    case 'py': return <FileCode size={14} className="text-ide-success flex-shrink-0" />;
    case 'js': case 'jsx': return <FileCode size={14} className="text-ide-warning flex-shrink-0" />;
    case 'ts': case 'tsx': return <FileCode size={14} className="text-primary flex-shrink-0" />;
    case 'java': return <FileCode size={14} className="text-ide-error flex-shrink-0" />;
    case 'json': return <FileJson size={14} className="text-ide-warning flex-shrink-0" />;
    default: return <File size={14} className="text-muted-foreground flex-shrink-0" />;
  }
};

const Sidebar = () => {
  const { files, activeFileId, setActiveFile } = useApp();
  const [explorerOpen, setExplorerOpen] = useState(true);

  return (
    <div className="bg-sidebar flex flex-col h-full select-none overflow-hidden">
      {/* Explorer header */}
      <div className="px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground/70 flex items-center justify-between">
        <span>Explorer</span>
        <Search size={12} className="text-muted-foreground/50 hover:text-muted-foreground cursor-pointer transition-colors" />
      </div>

      {/* Project folder */}
      <button
        onClick={() => setExplorerOpen(!explorerOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold text-foreground/90 hover:bg-ide-hover/50 w-full text-left transition-colors duration-150"
      >
        {explorerOpen
          ? <ChevronDown size={11} className="text-muted-foreground" />
          : <ChevronRight size={11} className="text-muted-foreground" />
        }
        <Folder size={13} className="text-primary/80" />
        <span className="tracking-wide">adpt-devos</span>
      </button>

      {/* File list */}
      {explorerOpen && (
        <div className="flex-1 overflow-y-auto scrollbar-thin py-0.5">
          {files.map((file, i) => (
            <button
              key={file.id}
              onClick={() => setActiveFile(file.id)}
              className={`group flex items-center gap-2 px-5 py-[5px] text-[12px] w-full text-left transition-all duration-100 ${
                activeFileId === file.id
                  ? 'bg-ide-light/80 text-foreground border-l-2 border-l-primary'
                  : 'text-muted-foreground hover:bg-ide-hover/40 hover:text-foreground/80 border-l-2 border-l-transparent'
              }`}
              style={{ animationDelay: `${i * 30}ms` }}
            >
              {getFileIcon(file.name)}
              <span className="truncate">{file.name}</span>
            </button>
          ))}
        </div>
      )}

      {/* Bottom section */}
      <div className="border-t border-border/40 px-3 py-2 text-[10px] text-muted-foreground/50 flex items-center justify-between">
        <span>{files.length} files</span>
        <span className="font-mono">v0.1.0</span>
      </div>
    </div>
  );
};

export default Sidebar;
