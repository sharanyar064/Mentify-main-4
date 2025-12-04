"use client";

import React, { useState } from "react";

export default function MindRelaxationExercises() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  const videos = [
    {
      title: "Mindful Breathing for Calmness 🌬️",
      desc: "Follow this short guided breathing exercise to ease anxiety.",
      url: "https://www.youtube.com/embed/inpok4MKVLM",
    },
    {
      title: "10-Min Guided Meditation 🧘‍♀️",
      desc: "A quick mindfulness meditation to reset your mood.",
      url: "https://www.youtube.com/embed/ZToicYcHIOU",
    },
    {
      title: "Progressive Muscle Relaxation 💪",
      desc: "Release physical tension and achieve deep relaxation.",
      url: "https://www.youtube.com/embed/ihO02wUzgkc",
    },
    {
      title: "Nature Sounds for Peace 🌿",
      desc: "Listen to nature-inspired sounds for stress relief.",
      url: "https://www.youtube.com/embed/1ZYbU82GVz4",
    },
    {
      title: "Focus & Calm Meditation 🎧",
      desc: "Improve focus and reduce racing thoughts.",
      url: "https://www.youtube.com/embed/MIr3RsUWrdo",
    },
    {
      title: "Yoga for Stress Relief 🧘‍♂️",
      desc: "Gentle yoga stretches to relax the body and mind.",
      url: "https://www.youtube.com/embed/v7AYKMP6rOE",
    },
    {
      title: "Sadhguru – Calm Your Mind 🕊️",
      desc: "Powerful insights and breathing guidance for clarity.",
      url: "https://www.youtube.com/embed/pLFX6dF1B9k",
    },
    {
      title: "Art of Living – Guided Meditation 🪷",
      desc: "A peaceful guided session for emotional balance.",
      url: "https://www.youtube.com/embed/MJvZz1uI7vA",
    },
    {
      title: "Sleep Meditation 😴",
      desc: "Relax your mind and fall asleep naturally.",
      url: "https://www.youtube.com/embed/Mp3mJ4vXh0k",
    },
    {
      title: "5-Min Breathing Exercise 🌈",
      desc: "Quick breathing routine to calm your mind instantly.",
      url: "https://www.youtube.com/embed/SEfs5TJZ6Nk",
    },
  ];

  return (
    <div className="p-6 bg-gradient-to-br from-orange-50 to-red-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        🌼 Mind Relaxation Exercises
      </h1>
      <p className="text-center text-gray-600 mb-10">
        Explore guided videos to help reduce stress, anxiety, and mental fatigue.
      </p>

      {/* Grid of videos */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {videos.map((video, index) => (
          <div
            key={index}
            className="bg-white shadow-lg rounded-xl p-5 border hover:shadow-2xl transition-transform hover:scale-105"
          >
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {video.title}
            </h3>
            <p className="text-sm text-gray-600 mb-3">{video.desc}</p>
            <button
              onClick={() => setSelectedVideo(video.url)}
              className="bg-gradient-to-r from-orange-400 to-red-500 text-white px-3 py-2 rounded-lg text-sm hover:opacity-90 transition"
            >
              ▶ Play Now
            </button>
          </div>
        ))}
      </div>

      {/* Video Popup Modal */}
      {selectedVideo && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-75 z-50">
          <div className="bg-white rounded-lg overflow-hidden shadow-lg max-w-3xl w-full relative">
            <button
              className="absolute top-2 right-2 text-gray-700 bg-gray-200 px-2 py-1 rounded-md hover:bg-gray-300"
              onClick={() => setSelectedVideo(null)}
            >
              ✖
            </button>
            <iframe
              width="100%"
              height="400"
              src={selectedVideo}
              title="Mind Relaxation Video"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}
