import TopBar from './TopBar';
import Sidebar from './Sidebar';
import CodeEditor from './CodeEditor';
import ChatPanel from './ChatPanel';
import StatusBar from './StatusBar';
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@/components/ui/resizable';

const MainLayout = () => {
  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-background">
      <TopBar />
      <div className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal" className="h-full">
          {/* Sidebar */}
          <ResizablePanel defaultSize={18} minSize={12} maxSize={30}>
            <Sidebar />
          </ResizablePanel>
          <ResizableHandle />
          {/* Main content: editor + chat */}
          <ResizablePanel defaultSize={82} minSize={50}>
            <ResizablePanelGroup direction="vertical" className="h-full">
              <ResizablePanel defaultSize={65} minSize={30}>
                <CodeEditor />
              </ResizablePanel>
              <ResizableHandle />
              <ResizablePanel defaultSize={35} minSize={20}>
                <ChatPanel />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
      <StatusBar />
    </div>
  );
};

export default MainLayout;
