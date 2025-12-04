"use client";

import React, { useState } from "react";
import { Dumbbell, Play, Clock, Users, X } from "lucide-react";

/**
 * MindRelaxationExercises.jsx
 * - 10 video categories for mind relaxation (embedded YouTube)
 * - Click a card to open a modal with the video + short description
 *
 * Usage: drop into your pages/app route and run `npm run dev`.
 */

const CATEGORIES = [
  {
    id: "stretch-breathe",
    name: "Stretch & Breathe",
    icon: "🌬️",
    description: "Short guided breathing and gentle stretches to release tension.",
    videoUrl: "https://www.youtube.com/embed/9fEo9my03Ks", // 5 Minute Calming Breathwork
  },
  {
    id: "mindful-walk",
    name: "Mindful Walking",
    icon: "🚶‍♀️",
    description: "A guided mindful walking practice to help you ground and slow your mind.",
    videoUrl: "https://www.youtube.com/embed/ShG6kISrHoU", // 10 Minute Guided Walking Meditation
  },
  {
    id: "tai-chi",
    name: "Tai Chi Flow",
    icon: "☯️",
    description: "Gentle tai chi routine to improve balance and calm the nervous system.",
    videoUrl: "https://www.youtube.com/embed/6RWYS2Xev_8", // 10 MINS TAI CHI - EASY
  },
  {
    id: "qigong",
    name: "Qigong Practice",
    icon: "✨",
    description: "Simple qigong movements for energy flow and relaxation.",
    videoUrl: "https://www.youtube.com/embed/Ac08kMK-dyI", // Morning Qi Gong 10 Min
  },
  {
    id: "dance-therapy",
    name: "Dance Therapy",
    icon: "💃",
    description: "Movement-based session to release tension and lift mood.",
    videoUrl: "https://www.youtube.com/embed/9DhwZqNJkIU", // 10-minute Dance Exercise to Release Stress
  },
  {
    id: "pilates",
    name: "Mindful Pilates",
    icon: "🧘‍♀️",
    description: "Short Pilates session focusing on breath and core engagement.",
    videoUrl: "https://www.youtube.com/embed/i1AIqSvfnWQ", // 10 Minute Pilates for Beginners
  },
  {
    id: "nature-movement",
    name: "Nature Movement",
    icon: "🌿",
    description: "Guided nature/grounding movement and visualization to reduce stress.",
    videoUrl: "https://www.youtube.com/embed/KO69v1OiWzc", // Walking Nature Meditation - 10 min
  },
  {
    id: "balance",
    name: "Balance Practice",
    icon: "⚖️",
    description: "Short balance exercises to increase steadiness and calm the mind.",
    videoUrl: "https://www.youtube.com/embed/uth_9K3EmDI", // 10 Minute Balance Exercises
  },
  {
    id: "low-impact",
    name: "Low-Impact Flow",
    icon: "🤸‍♀️",
    description: "Gentle low-impact flow to move the body without strain.",
    videoUrl: "https://www.youtube.com/embed/EM5g9jnuwJw", // 10-Minute Low-Impact Flow
  },
  {
    id: "cooldown",
    name: "Cooldown Stretch",
    icon: "🧊",
    description: "Guided cooldown and stretching routine to relax the body after movement.",
    videoUrl: "https://www.youtube.com/embed/tXWh-dowiLg", // 10 min Full Body Cool Down Stretches
  },
];

export default function MindRelaxationExercises() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-blue-500 p-3 rounded-full">
              <Dumbbell className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Mind Relaxation Exercises</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Short guided videos that help reduce stress, calm the nervous system, and support mental well-being.
          </p>
        </div>

        {/* Featured video + intro */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-3">Try a short practice</h2>
              <p className="text-gray-600 mb-4">
                Pick any category below — each opens a short, high-quality video you can follow along with.
                These are suitable for beginners and use calm, steady instructions.
              </p>
              <ul className="list-disc pl-5 text-gray-600">
                <li>Built for short practice: 5–15 minutes</li>
                <li>Works offline in your browser via YouTube embed</li>
                <li>Pause/resize the modal and come back when ready</li>
              </ul>
            </div>

            <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
              {/* show first category video preview (Stretch & Breathe) */}
              <iframe
                src={CATEGORIES[0].videoUrl}
                title={CATEGORIES[0].name}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>

        {/* Grid of categories */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Exercise Categories</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelected(cat)}
                className="bg-white rounded-lg px-4 py-3 shadow hover:shadow-md transition-all hover:scale-105 text-left flex flex-col"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{cat.icon}</span>
                  <div>
                    <div className="text-gray-800 font-medium">{cat.name}</div>
                    <div className="text-gray-500 text-sm mt-1">{cat.description}</div>
                  </div>
                </div>
                <div className="mt-3 self-end">
                  <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded text-sm">
                    <Play className="w-4 h-4" /> Watch
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Footer note */}
        <div className="text-center mt-8">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 max-w-2xl mx-auto">
            <p className="text-yellow-800">
              <strong>Health notice:</strong> If you have physical health concerns, mobility limitations, or specific mental health conditions, consult a qualified professional before starting new exercises.
            </p>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full relative">
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-2">{selected.name}</h3>
              <p className="text-gray-600 mb-4">{selected.description}</p>

              <div className="aspect-video rounded overflow-hidden shadow-lg">
                <iframe
                  src={selected.videoUrl}
                  title={selected.name}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>

              <div className="mt-4 flex justify-between items-center">
                <a
                  href={selected.videoUrl.replace("/embed/", "/watch?v=")}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-blue-600 hover:underline"
                >
                  Open on YouTube
                </a>
                <button
                  onClick={() => setSelected(null)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
