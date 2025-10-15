import React, { useState } from "react";
import { ImageIcon, Upload } from "lucide-react";

export const CanvasArea: React.FC = () => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    // TODO: Handle file drop with Tauri
    const files = Array.from(e.dataTransfer.files);
    console.log("Files dropped:", files);
  };

  return (
    <div className="flex-1 bg-neutral-900 flex items-center justify-center p-8">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          w-full h-full rounded-xl border-2 border-dashed transition-all duration-200
          flex flex-col items-center justify-center gap-4
          ${
            isDragging
              ? "border-blue-500 bg-blue-500/5"
              : "border-neutral-700 bg-neutral-850/50"
          }
        `}
      >
        {/* Canvas Placeholder */}
        <div
          className={`
          w-20 h-20 rounded-full flex items-center justify-center transition-colors
          ${isDragging ? "bg-blue-500/20" : "bg-neutral-800"}
        `}
        >
          <ImageIcon
            className={`w-10 h-10 ${isDragging ? "text-blue-400" : "text-gray-500"}`}
          />
        </div>

        <div className="text-center">
          <h3 className="text-xl font-medium text-gray-300 mb-2">
            {isDragging
              ? "Drop your file here"
              : "Drop an image or video to start"}
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Supports PNG, JPG, MP4, MOV formats
          </p>
          <button className="btn-secondary flex items-center gap-2 mx-auto">
            <Upload className="w-4 h-4" />
            <span>Browse Files</span>
          </button>
        </div>

        {/* Grid overlay for visual effect */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div
            className="w-full h-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: "50px 50px",
            }}
          />
        </div>
      </div>
    </div>
  );
};
