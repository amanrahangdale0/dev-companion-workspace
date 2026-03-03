import TopBar from './TopBar';
import Sidebar from './Sidebar';
import CodeEditor from './CodeEditor';
import ChatPanel from './ChatPanel';
import StatusBar from './StatusBar';

const MainLayout = () => {
  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden">
      <TopBar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Editor area - takes ~60% height */}
          <div className="flex-[3] min-h-0 overflow-hidden">
            <CodeEditor />
          </div>
          {/* Chat panel - takes ~40% height */}
          <div className="flex-[2] min-h-0 overflow-hidden">
            <ChatPanel />
          </div>
        </div>
      </div>
      <StatusBar />
    </div>
  );
};

export default MainLayout;
