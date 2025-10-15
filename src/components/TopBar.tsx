import React from "react";
import { Undo2, Redo2, Download, Moon, Sun } from "lucide-react";

interface TopBarProps {
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onUndo?: () => void;
  onRedo?: () => void;
  onExport?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  isDarkMode,
  onToggleTheme,
  onUndo,
  onRedo,
  onExport,
}) => {
  return (
    <div className="h-14 bg-neutral-850 border-b border-neutral-700 flex items-center justify-between px-4">
      {/* Left: App Name & Logo */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">FF</span>
        </div>
        <h1 className="text-lg font-semibold text-gray-100">FrameForge</h1>
        <span className="text-xs text-gray-500 px-2 py-1 bg-neutral-800 rounded">
          MVP
        </span>
      </div>

      {/* Center: Action Buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={onUndo}
          className="p-2 hover:bg-neutral-800 rounded-lg transition-colors group"
          title="Undo"
        >
          <Undo2 className="w-5 h-5 text-gray-400 group-hover:text-gray-200" />
        </button>
        <button
          onClick={onRedo}
          className="p-2 hover:bg-neutral-800 rounded-lg transition-colors group"
          title="Redo"
        >
          <Redo2 className="w-5 h-5 text-gray-400 group-hover:text-gray-200" />
        </button>

        <div className="w-px h-6 bg-neutral-700 mx-2" />

        <button
          onClick={onExport}
          className="btn-primary flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          <span>Export</span>
        </button>
      </div>

      {/* Right: Theme Toggle */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleTheme}
          className="p-2 hover:bg-neutral-800 rounded-lg transition-colors group"
          title="Toggle theme"
        >
          {isDarkMode ? (
            <Sun className="w-5 h-5 text-gray-400 group-hover:text-gray-200" />
          ) : (
            <Moon className="w-5 h-5 text-gray-400 group-hover:text-gray-200" />
          )}
        </button>
      </div>
    </div>
  );
};
