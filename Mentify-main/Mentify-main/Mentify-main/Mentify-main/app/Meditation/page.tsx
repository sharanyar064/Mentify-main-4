"use client";

import React, { useState } from "react";
import { Flower, Play, Brain, Heart, Clock, X } from "lucide-react";
import ContentViewer from "@/components/ContentViewer";
import { CONTENT_CATEGORIES } from "@/data/content";

/**
 * Meditation page with 10 video categories.
 * Click a card to open a modal with an embedded YouTube video.
 *
 * No external assets required — uses YouTube embeds.
 */

const CATEGORIES = [
  {
    id: "mindfulness",
    name: "Mindfulness Meditation",
    icon: "🧘",
    description: "A short practice to bring attention to the present moment (Jon Kabat-Zinn style).",
    videoUrl: "https://www.youtube.com/embed/6p_yaNFSYao", // Guided Mindfulness practice
  },
  {
    id: "guided-anxiety",
    name: "Guided Meditation for Anxiety",
    icon: "🌿",
    description: "A calming guided session targeted at reducing anxious thoughts.",
    videoUrl: "https://www.youtube.com/embed/MIr3RsUWrdo", // guided anxiety meditation example
  },
  {
    id: "deep-breathing",
    name: "Deep Breathing for Calm",
    icon: "🌬️",
    description: "Simple breathing exercises to slow the nervous system and reduce stress.",
    videoUrl: "https://www.youtube.com/embed/odADwWzHR24", // box breathing / deep breathing example
  },
  {
    id: "body-scan",
    name: "Body Scan for Release",
    icon: "🔎",
    description: "A gentle body scan to release tension and increase somatic awareness.",
    videoUrl: "https://www.youtube.com/embed/5EoVqk1bFQw", // body scan example
  },
  {
    id: "loving-kindness",
    name: "Loving-Kindness (Metta)",
    icon: "💛",
    description: "Cultivate compassion for yourself and others with this short metta practice.",
    videoUrl: "https://www.youtube.com/embed/7H8LyVJZqv8", // loving-kindness example
  },
  {
    id: "visualization",
    name: "Visualization for Positivity",
    icon: "🌈",
    description: "Create calm, positive imagery to shift mood and perspective.",
    videoUrl: "https://www.youtube.com/embed/Yf7r0gqVQh8", // visualization example
  },
  {
    id: "sound-bath",
    name: "Sound Bath Meditation",
    icon: "🔔",
    description: "Short sound-bath to soothe the mind — helpful for grounding and relaxation.",
    videoUrl: "https://www.youtube.com/embed/ewV0xtdtmSg", // short sound bath
  },
  {
    id: "morning-intention",
    name: "Morning Intention",
    icon: "☀️",
    description: "Start your day with a short intention-setting meditation.",
    videoUrl: "https://www.youtube.com/embed/9dQ9g9GdG2E", // morning intention sample
  },
  {
    id: "sleep",
    name: "Sleep Meditation",
    icon: "🌙",
    description: "A gentle, short practice to help you unwind and prepare for sleep.",
    videoUrl: "https://www.youtube.com/embed/ZToicYcHIOU", // sleep relaxation example
  },
  {
    id: "gratitude",
    name: "Gratitude Meditation",
    icon: "🙏",
    description: "Short gratitude practice to enhance positive affect and wellbeing.",
    videoUrl: "https://www.youtube.com/embed/6p_yaNFSYao?start=600", // reuse mindfulness but start later; replace if desired
  },
];

export default function MeditationPage() {
  const [selected, setSelected] = useState<null | (typeof CATEGORIES)[0]>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100">
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Header */}
        <div className="text-center mb-8 lg:col-span-1">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-purple-500 p-3 rounded-full">
              <Flower className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Meditation & Mindfulness</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Short guided meditations to relax your mind, reduce anxiety, and improve sleep. Pick a practice and follow along.
          </p>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 lg:col-span-2">
          <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
            <iframe
              src={CATEGORIES[0].videoUrl}
              title={CATEGORIES[0].name}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>

          <div className="mt-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">10-Minute Guided Meditation</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              This highlighted practice is a gentle introduction — many of the categories below provide equally short and effective exercises.
              Pick a category to open a focused, high-quality guided video.
            </p>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-8 lg:col-span-2">
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Brain className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 ml-3">Mental Clarity</h3>
            </div>
            <p className="text-gray-600">Clear the mind and boost focus with regular short practice.</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="bg-pink-100 p-2 rounded-lg">
                <Heart className="w-6 h-6 text-pink-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 ml-3">Emotional Balance</h3>
            </div>
            <p className="text-gray-600">Build resilience and reduce reactivity through gentle awareness practices.</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 ml-3">Quick & Effective</h3>
            </div>
            <p className="text-gray-600">10 minutes daily can reduce stress — fits into busy schedules.</p>
          </div>
        </div>

        {/* Breathing Exercise */}
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Quick Breathing Exercise</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Breathe In</h3>
              <p className="text-gray-600">Slow inhale for 4 counts</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Hold</h3>
              <p className="text-gray-600">Hold for 4 counts</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Breathe Out</h3>
              <p className="text-gray-600">Slow exhale for 4 counts</p>
            </div>
          </div>
          <div className="text-center mt-6">
            <p className="text-gray-600">Repeat 3–5 cycles whenever you feel tension or overwhelm.</p>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="mt-8 lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Meditation Categories</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelected(cat)}
                className="bg-white rounded-lg px-4 py-3 shadow hover:shadow-md transition-all hover:scale-105 text-left"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{cat.icon}</span>
                  <span className="text-gray-800 font-medium">{cat.name}</span>
                </div>
                <p className="text-gray-600 text-sm mt-1">{cat.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Books Sidebar */}
        <aside className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Meditation Books</h2>
            <div className="space-y-4 max-h-[70vh] overflow-auto pr-2">
              {[
                { title: "Mindfulness Basics", items: [
                  "Wherever You Go, There You Are", "Mindfulness in Plain English",
                  "The Miracle of Mindfulness", "10% Happier", "The Mind Illuminated"
                ]},
                { title: "Compassion & Kindness", items: [
                  "The Book of Joy", "Radical Acceptance", "Self-Compassion",
                  "Lovingkindness", "The Compassionate Mind"
                ]},
                { title: "Stress & Sleep", items: [
                  "Why Zebras Don’t Get Ulcers", "The Sleep Book", "Why We Sleep",
                  "Calm", "The Headspace Guide to Meditation"
                ]},
                { title: "Philosophy & Depth", items: [
                  "The Power of Now", "A New Earth", "Waking Up",
                  "Zen Mind, Beginner’s Mind", "Being Peace"
                ]},
              ].map((group) => (
                <div key={group.title}>
                  <h3 className="text-sm font-semibold text-purple-700 mb-2">{group.title}</h3>
                  <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                    {group.items.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Footer call to action */}
        <div className="text-center mt-8 lg:col-span-2">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 max-w-2xl mx-auto">
            <p className="text-green-800">
              <strong>Remember:</strong> Meditation is a practice — be gentle with yourself and practice regularly for best results.
            </p>
          </div>
        </div>
      </div>

      {/* Video Modal (local modal) */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full relative">
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 text-gray-600 hover:text-gray-900"
              aria-label="Close modal"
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

      {/* Optional: keep your original ContentViewer usage if you prefer — currently unused */}
      {/* {false && (
        <ContentViewer
          category={CONTENT_CATEGORIES.find(cat => cat.id === "some-id")!}
          isOpen={false}
          onClose={() => {}}
        />
      )} */}
    </div>
  );
}
