import React, { useState } from "react";
import { TopBar } from "./components/TopBar";
import { Sidebar, SidebarTab } from "./components/Sidebar";
import { ChatPanel } from "./components/ChatPanel";
import { AssetsPanel } from "./components/AssetsPanel";
import { SettingsPanel } from "./components/SettingsPanel";
import { CanvasArea } from "./components/CanvasArea";
import { BottomBar } from "./components/BottomBar";
import "./styles/globals.css";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState<SidebarTab>("chat");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleExport = () => {
    console.log("Export triggered");
    // TODO: Implement export with FFmpeg
  };

  const renderSidebarContent = () => {
    if (isSidebarCollapsed) return null;

    switch (activeTab) {
      case "chat":
        return <ChatPanel />;
      case "assets":
        return <AssetsPanel />;
      case "settings":
        return <SettingsPanel />;
      default:
        return null;
    }
  };

  return (
    <div className={`h-screen flex flex-col ${isDarkMode ? "dark" : ""}`}>
      {/* Top Bar */}
      <TopBar
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode(!isDarkMode)}
        onExport={handleExport}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />

        {/* Sidebar Panel Content */}
        {!isSidebarCollapsed && (
          <div className="w-96 border-r border-neutral-700 overflow-hidden">
            {renderSidebarContent()}
          </div>
        )}

        {/* Canvas Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <CanvasArea />
          <BottomBar />
        </div>
      </div>
    </div>
  );
}

export default App;
