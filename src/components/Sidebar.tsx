import React from "react";
import { MessageSquare, Image, Settings, ChevronLeft } from "lucide-react";
import clsx from "clsx";

export type SidebarTab = "chat" | "assets" | "settings";

interface SidebarProps {
  activeTab: SidebarTab;
  onTabChange: (tab: SidebarTab) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  isCollapsed,
  onToggleCollapse,
}) => {
  const tabs = [
    { id: "chat" as SidebarTab, icon: MessageSquare, label: "AI Chat" },
    { id: "assets" as SidebarTab, icon: Image, label: "Assets" },
    { id: "settings" as SidebarTab, icon: Settings, label: "Settings" },
  ];

  return (
    <div
      className={clsx(
        "bg-neutral-850 border-r border-neutral-700 transition-all duration-300 flex",
        isCollapsed ? "w-16" : "w-16"
      )}
    >
      {/* Icon Bar */}
      <div className="flex flex-col w-16 border-r border-neutral-700">
        {/* Tabs */}
        <div className="flex-1 py-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={clsx(
                  "w-full h-12 flex items-center justify-center transition-colors group relative",
                  isActive
                    ? "text-blue-400 bg-neutral-800"
                    : "text-gray-400 hover:text-gray-200 hover:bg-neutral-800/50"
                )}
                title={tab.label}
              >
                <Icon className="w-5 h-5" />
                {isActive && (
                  <div className="absolute left-0 w-0.5 h-8 bg-blue-500 rounded-r" />
                )}
              </button>
            );
          })}
        </div>

        {/* Collapse Toggle */}
        <button
          onClick={onToggleCollapse}
          className="h-12 flex items-center justify-center text-gray-400 hover:text-gray-200 hover:bg-neutral-800 transition-colors"
          title={isCollapsed ? "Expand" : "Collapse"}
        >
          <ChevronLeft
            className={clsx(
              "w-5 h-5 transition-transform",
              isCollapsed && "rotate-180"
            )}
          />
        </button>
      </div>
    </div>
  );
};
