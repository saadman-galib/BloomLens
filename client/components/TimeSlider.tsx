"use client";

import { useState, useEffect, useRef } from "react";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";

interface TimeSliderProps {
  onTimeChange: (time: number) => void;
}

const TimeSlider = ({ onTimeChange }: TimeSliderProps) => {
  const [time, setTime] = useState(2023); // Default to 2023
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1000); // ms per year
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const minYear = 2010;
  const maxYear = 2024; // Using 2024 as max since we have realistic data

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = parseInt(e.target.value);
    setTime(newTime);
    onTimeChange(newTime);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handlePrevious = () => {
    const newTime = Math.max(minYear, time - 1);
    setTime(newTime);
    onTimeChange(newTime);
  };

  const handleNext = () => {
    const newTime = Math.min(maxYear, time + 1);
    setTime(newTime);
    onTimeChange(newTime);
  };

  const handleReset = () => {
    setTime(minYear);
    onTimeChange(minYear);
    setIsPlaying(false);
  };

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setTime((prevTime) => {
          const nextTime = prevTime + 1;
          if (nextTime > maxYear) {
            // Loop back to start
            onTimeChange(minYear);
            return minYear;
          }
          onTimeChange(nextTime);
          return nextTime;
        });
      }, speed);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, speed, onTimeChange, minYear, maxYear]);

  return (
    <div className="p-5 bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <label
          htmlFor="time-slider"
          className="text-sm font-semibold text-gray-900"
        >
          Time Period
        </label>
        <span className="text-lg font-bold text-green-600">{time}</span>
      </div>

      {/* Slider */}
      <input
        id="time-slider"
        type="range"
        min={minYear}
        max={maxYear}
        value={time}
        onChange={handleChange}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
        style={{
          background: `linear-gradient(to right, #16a34a 0%, #16a34a ${
            ((time - minYear) / (maxYear - minYear)) * 100
          }%, #e5e7eb ${
            ((time - minYear) / (maxYear - minYear)) * 100
          }%, #e5e7eb 100%)`,
        }}
      />

      <div className="flex justify-between text-xs text-gray-500 mt-1 mb-4">
        <span>{minYear}</span>
        <span>{maxYear}</span>
      </div>

      {/* Playback Controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={handleReset}
          className="flex-1 px-3 py-2 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          title="Reset to start"
        >
          <SkipBack className="w-4 h-4 mx-auto" />
        </button>

        <button
          onClick={handlePrevious}
          disabled={time === minYear}
          className="flex-1 px-3 py-2 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
          title="Previous year"
        >
          -1
        </button>

        <button
          onClick={handlePlayPause}
          className={`flex-1 px-4 py-2 text-xs font-medium text-white rounded-lg transition-colors ${
            isPlaying
              ? "bg-red-600 hover:bg-red-700"
              : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 mx-auto" />
          ) : (
            <Play className="w-4 h-4 mx-auto" />
          )}
        </button>

        <button
          onClick={handleNext}
          disabled={time === maxYear}
          className="flex-1 px-3 py-2 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
          title="Next year"
        >
          +1
        </button>

        <button
          onClick={() => setIsPlaying(false)}
          className="flex-1 px-3 py-2 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          title="Go to latest"
        >
          <SkipForward className="w-4 h-4 mx-auto" />
        </button>
      </div>

      {/* Speed Control */}
      <div className="mt-3 pt-3 border-t border-gray-200">
        <label className="text-xs text-gray-600 mb-1 block">
          Animation Speed
        </label>
        <select
          value={speed}
          onChange={(e) => setSpeed(parseInt(e.target.value))}
          className="w-full px-2 py-1.5 text-xs border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
        >
          <option value={2000}>Slow (2s/year)</option>
          <option value={1000}>Normal (1s/year)</option>
          <option value={500}>Fast (0.5s/year)</option>
          <option value={250}>Very Fast (0.25s/year)</option>
        </select>
      </div>

      {isPlaying && (
        <div className="mt-3 flex items-center gap-2 text-xs text-green-600 bg-green-50 px-3 py-2 rounded-lg">
          <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
          <span>Playing animation...</span>
        </div>
      )}
    </div>
  );
};

export default TimeSlider;
