import { useApp } from '@/context/AppContext';
import { GitBranch, Circle, CheckCircle2 } from 'lucide-react';

const StatusBar = () => {
  const { getActiveFile, editorLanguage } = useApp();
  const activeFile = getActiveFile();

  return (
    <div className="h-[22px] bg-primary/90 flex items-center justify-between px-3 text-primary-foreground/90 text-[10px] select-none font-medium tracking-wide">
      <div className="flex items-center gap-3">
        <span className="flex items-center gap-1 hover:text-primary-foreground cursor-default transition-colors">
          <GitBranch size={11} />
          main
        </span>
        <span className="flex items-center gap-1">
          <CheckCircle2 size={10} />
          0 errors
        </span>
      </div>
      <div className="flex items-center gap-4">
        {activeFile && <span>Ln 1, Col 1</span>}
        <span className="capitalize">{editorLanguage}</span>
        <span>UTF-8</span>
        <span>LF</span>
        {activeFile && <span className="text-primary-foreground/60">{activeFile.name}</span>}
      </div>
    </div>
  );
};

export default StatusBar;
