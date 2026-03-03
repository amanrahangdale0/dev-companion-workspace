import { useApp } from '@/context/AppContext';
import { Save, FolderOpen, Plus, Settings, Terminal } from 'lucide-react';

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
    <div className="h-10 bg-ide-darkest border-b border-border flex items-center justify-between px-3 select-none">
      <div className="flex items-center gap-1">
        <div className="flex items-center gap-2 mr-4">
          <div className="w-5 h-5 rounded bg-primary flex items-center justify-center">
            <span className="text-primary-foreground text-[10px] font-bold font-mono">A</span>
          </div>
          <span className="text-foreground text-sm font-semibold tracking-wide">ADPT DevOS</span>
        </div>

        <button onClick={handleNewFile} className="ide-topbar-btn" title="New File">
          <Plus size={14} />
          <span>New</span>
        </button>
        <button onClick={openFile} className="ide-topbar-btn" title="Open File">
          <FolderOpen size={14} />
          <span>Open</span>
        </button>
        <button onClick={saveFile} className="ide-topbar-btn" title="Save">
          <Save size={14} />
          <span>Save</span>
        </button>
      </div>

      <div className="flex items-center gap-1">
        <button className="ide-topbar-btn" title="Terminal">
          <Terminal size={14} />
        </button>
        <button className="ide-topbar-btn" title="Settings">
          <Settings size={14} />
        </button>
      </div>
    </div>
  );
};

export default TopBar;
