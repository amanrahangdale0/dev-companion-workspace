import { useApp } from '@/context/AppContext';
import { Save, FolderOpen, Plus, Settings, Terminal, Minus, Square, X } from 'lucide-react';

const TopBar = () => {
  const { saveFile, openFile, addFile } = useApp();

  const handleNewFile = () => {
    const name = prompt('Enter file name:');
    if (name) {
      const ext = name.split('.').pop() || '';
      const langMap: Record<string, string> = {
        js: 'javascript', ts: 'typescript', py: 'python',
        java: 'java', json: 'json', html: 'html', css: 'css',
      };
      addFile(name, langMap[ext] || 'javascript');
    }
  };

  return (
    <div className="h-11 ide-glass ide-surface flex items-center justify-between px-3 select-none relative z-10">
      {/* Left: Brand + actions */}
      <div className="flex items-center gap-1">
        {/* Brand */}
        <div className="flex items-center gap-2 mr-5">
          <div className="w-5 h-5 rounded-md bg-primary/90 flex items-center justify-center ide-depth-1">
            <span className="text-primary-foreground text-[10px] font-bold font-mono leading-none">A</span>
          </div>
          <span className="text-foreground/90 text-[13px] font-semibold tracking-wide">ADPT DevOS</span>
        </div>

        <div className="w-px h-4 bg-border/40 mr-1" />

        <button onClick={handleNewFile} className="ide-topbar-btn" title="New File">
          <Plus size={13} />
          <span>New</span>
        </button>
        <button onClick={openFile} className="ide-topbar-btn" title="Open File">
          <FolderOpen size={13} />
          <span>Open</span>
        </button>
        <button onClick={saveFile} className="ide-topbar-btn" title="Save">
          <Save size={13} />
          <span>Save</span>
        </button>
      </div>

      {/* Right: Tools + window controls */}
      <div className="flex items-center gap-1">
        <button className="ide-topbar-btn" title="Terminal">
          <Terminal size={13} />
        </button>
        <button className="ide-topbar-btn" title="Settings">
          <Settings size={13} />
        </button>

        <div className="w-px h-4 bg-border/40 mx-1.5" />

        {/* Mac-style window controls (decorative) */}
        <div className="flex items-center gap-1.5 ml-1">
          <div className="w-3 h-3 rounded-full bg-ide-error/70 hover:bg-ide-error transition-colors cursor-default" />
          <div className="w-3 h-3 rounded-full bg-ide-warning/70 hover:bg-ide-warning transition-colors cursor-default" />
          <div className="w-3 h-3 rounded-full bg-ide-success/70 hover:bg-ide-success transition-colors cursor-default" />
        </div>
      </div>
    </div>
  );
};

export default TopBar;
