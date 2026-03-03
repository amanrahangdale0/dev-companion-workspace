import { useApp } from '@/context/AppContext';
import { GitBranch, Circle } from 'lucide-react';

const StatusBar = () => {
  const { getActiveFile, editorLanguage, files } = useApp();
  const activeFile = getActiveFile();

  return (
    <div className="h-6 bg-primary flex items-center justify-between px-3 text-primary-foreground text-[11px] select-none">
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1">
          <GitBranch size={12} />
          main
        </span>
        <span className="flex items-center gap-1">
          <Circle size={8} fill="currentColor" />
          0 errors
        </span>
      </div>
      <div className="flex items-center gap-3">
        {activeFile && <span>{activeFile.name}</span>}
        <span className="capitalize">{editorLanguage}</span>
        <span>UTF-8</span>
        <span>ADPT DevOS v0.1.0</span>
      </div>
    </div>
  );
};

export default StatusBar;
