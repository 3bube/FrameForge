import React from "react";
import { FolderOpen, Upload } from "lucide-react";

export const AssetsPanel: React.FC = () => {
  const handleFileUpload = () => {
    // TODO: Implement file upload with Tauri dialog
    console.log("File upload triggered");
  };

  return (
    <div className="flex flex-col h-full bg-neutral-900">
      {/* Header */}
      <div className="px-4 py-3 border-b border-neutral-700">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <FolderOpen className="w-5 h-5 text-blue-400" />
          Assets
        </h2>
        <p className="text-xs text-gray-500 mt-1">Manage your imported media</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        {/* Empty State */}
        <div className="flex flex-col items-center justify-center h-full text-center">
          <div className="w-16 h-16 bg-neutral-800 rounded-full flex items-center justify-center mb-4">
            <Upload className="w-8 h-8 text-gray-500" />
          </div>
          <h3 className="text-lg font-medium text-gray-300 mb-2">
            No assets yet
          </h3>
          <p className="text-sm text-gray-500 mb-6 max-w-xs">
            Upload images or videos to start editing with AI
          </p>
          <button
            onClick={handleFileUpload}
            className="btn-primary flex items-center gap-2"
          >
            <Upload className="w-4 h-4" />
            <span>Import Files</span>
          </button>
        </div>

        {/* Future: Asset grid will go here */}
      </div>
    </div>
  );
};
