"use client";

import { useState } from "react";

interface StoryModeProps {
  onToggle: (enabled: boolean) => void;
}

const StoryMode = ({ onToggle }: StoryModeProps) => {
  const [isEnabled, setIsEnabled] = useState(false);

  const handleToggle = () => {
    const newState = !isEnabled;
    setIsEnabled(newState);
    onToggle(newState);
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Story Mode</h3>
      <button
        onClick={handleToggle}
        className={`px-4 py-2 rounded ${
          isEnabled ? "bg-green-500 text-white" : "bg-gray-300 text-gray-700"
        }`}
      >
        {isEnabled ? "Enabled" : "Disabled"}
      </button>
      <p className="text-sm text-gray-600 mt-2">
        {isEnabled
          ? "Story mode is active. Explore blooming narratives across regions."
          : "Enable story mode to view animated bloom stories."}
      </p>
    </div>
  );
};

export default StoryMode;
