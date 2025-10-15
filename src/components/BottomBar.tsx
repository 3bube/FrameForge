import React from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react";

export const BottomBar: React.FC = () => {
  const [isPlaying, setIsPlaying] = React.useState(false);

  return (
    <div className="h-24 bg-neutral-850 border-t border-neutral-700 flex flex-col">
      {/* Timeline Track */}
      <div className="flex-1 px-4 py-2">
        <div className="relative w-full h-full flex items-center">
          {/* Timeline ruler */}
          <div className="w-full h-2 bg-neutral-800 rounded-full relative overflow-hidden">
            {/* Progress indicator */}
            <div className="absolute left-0 top-0 h-full w-1/3 bg-blue-600 rounded-full" />
            {/* Playhead */}
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg border-2 border-blue-500"
              style={{ left: "33%" }}
            />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="h-12 px-4 flex items-center justify-between border-t border-neutral-700">
        {/* Left: Playback controls */}
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-neutral-800 rounded-lg transition-colors">
            <SkipBack className="w-4 h-4 text-gray-400" />
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-white" />
            ) : (
              <Play className="w-4 h-4 text-white" />
            )}
          </button>
          <button className="p-2 hover:bg-neutral-800 rounded-lg transition-colors">
            <SkipForward className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        {/* Center: Timecode */}
        <div className="text-sm font-mono text-gray-400">00:00 / 00:00</div>

        {/* Right: Volume */}
        <div className="flex items-center gap-2">
          <Volume2 className="w-4 h-4 text-gray-400" />
          <div className="w-24 h-1 bg-neutral-700 rounded-full overflow-hidden">
            <div className="h-full w-3/4 bg-gray-400 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
};
