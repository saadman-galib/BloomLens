"use client";

import Navbar from "@/components/Navbar";
import { useState, useEffect } from "react";
import { Play, Pause, ChevronLeft, ChevronRight } from "lucide-react";

const scenes = [
  {
    id: 1,
    title: "Earth's Pulse",
    description:
      "Every year, our planet undergoes a remarkable transformation. Vegetation awakens, blooms, and creates the life-sustaining oxygen we breathe.",
    background: "bg-gradient-to-br from-blue-600 via-teal-500 to-green-500",
    icon: "🌍",
  },
  {
    id: 2,
    title: "The Bloom Cycle",
    description:
      "From the first green shoots in spring to the vibrant flowers of summer, watch as continents come alive with color and life.",
    background:
      "bg-gradient-to-br from-green-500 via-emerald-400 to-yellow-400",
    icon: "🌸",
  },
  {
    id: 3,
    title: "Impact of Climate",
    description:
      "Climate change is shifting bloom patterns. Some regions bloom earlier, others later. See how human activity affects nature's rhythm.",
    background: "bg-gradient-to-br from-yellow-500 via-orange-400 to-red-500",
    icon: "🌡️",
  },
  {
    id: 4,
    title: "Future of Flora",
    description:
      "With better understanding and action, we can protect and restore Earth's blooming cycles for generations to come.",
    background: "bg-gradient-to-br from-purple-500 via-green-500 to-teal-500",
    icon: "🌱",
  },
  {
    id: 5,
    title: "What You Can Do",
    description:
      "Every action counts. Plant trees, reduce emissions, and support conservation. Together, we can ensure Earth continues to bloom.",
    background: "bg-gradient-to-br from-teal-500 via-blue-500 to-indigo-600",
    icon: "🤝",
  },
];

export default function StoriesPage() {
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (isPlaying) {
      const timer = setTimeout(() => {
        setCurrentScene((prev) => (prev + 1) % scenes.length);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [currentScene, isPlaying]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handlePrev = () => {
    setCurrentScene((prev) => (prev - 1 + scenes.length) % scenes.length);
    setIsPlaying(false);
  };

  const handleNext = () => {
    setCurrentScene((prev) => (prev + 1) % scenes.length);
    setIsPlaying(false);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar currentPage="stories" />
      </div>

      {/* Story Content */}
      <div className="relative h-screen overflow-hidden">
        {/* Background with smooth transition */}
        <div
          className={`absolute inset-0 ${scenes[currentScene].background} transition-all duration-1000`}
        >
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-white px-4 pt-16">
          <div className="text-center max-w-4xl animate-fade-in">
            <div className="text-7xl md:text-8xl mb-8 animate-bounce-slow">
              {scenes[currentScene].icon}
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 drop-shadow-lg">
              {scenes[currentScene].title}
            </h1>
            <p className="text-lg md:text-2xl leading-relaxed mb-8 drop-shadow-md max-w-3xl mx-auto">
              {scenes[currentScene].description}
            </p>

            {/* Scene counter */}
            <div className="text-sm font-medium">
              {currentScene + 1} / {scenes.length}
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-6 z-20">
          <button
            onClick={handlePrev}
            className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full transition-all"
            aria-label="Previous scene"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handlePlayPause}
            className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-4 rounded-full transition-all"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <Pause className="w-6 h-6" />
            ) : (
              <Play className="w-6 h-6" />
            )}
          </button>

          <button
            onClick={handleNext}
            className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-3 rounded-full transition-all"
            aria-label="Next scene"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Scene Dots */}
        <div className="absolute bottom-8 right-8 flex flex-col gap-3 z-20">
          {scenes.map((scene, index) => (
            <button
              key={scene.id}
              onClick={() => {
                setCurrentScene(index);
                setIsPlaying(false);
              }}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentScene
                  ? "bg-white scale-125"
                  : "bg-white/50 hover:bg-white/75"
              }`}
              aria-label={`Go to scene ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
