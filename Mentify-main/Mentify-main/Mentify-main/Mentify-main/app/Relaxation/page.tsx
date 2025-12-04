"use client";

import { useState } from "react";
import { Music, Play, Headphones, Volume2, Heart, Moon } from "lucide-react";
import ContentViewer from "@/components/ContentViewer";
import { CONTENT_CATEGORIES } from "@/data/content";

export default function Relaxation() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-indigo-500 p-3 rounded-full">
              <Music className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Relaxation & Music</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Listen to soothing music and calm your thoughts. Find peace and tranquility through the healing power of sound.
          </p>
        </div>

        {/* Video Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="aspect-video rounded-xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.youtube.com/embed/2OEL4P1Rz04"
              title="Soothing Music for Relaxation"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
          
          <div className="mt-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Soothing Music for Relaxation</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Immerse yourself in calming melodies designed to reduce stress, anxiety, and promote deep relaxation. 
              This carefully curated selection of peaceful music can help you unwind, meditate, or simply find a moment of peace in your day.
            </p>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="bg-indigo-100 p-2 rounded-lg">
                <Headphones className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 ml-3">Stress Reduction</h3>
            </div>
            <p className="text-gray-600">
              Calming music has been scientifically proven to lower cortisol levels and reduce stress hormones in the body.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="bg-purple-100 p-2 rounded-lg">
                <Heart className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 ml-3">Emotional Healing</h3>
            </div>
            <p className="text-gray-600">
              Music therapy can help process emotions, improve mood, and provide comfort during difficult times.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-4">
              <div className="bg-blue-100 p-2 rounded-lg">
                <Moon className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 ml-3">Better Sleep</h3>
            </div>
            <p className="text-gray-600">
              Relaxing music can improve sleep quality and help you fall asleep faster by calming the nervous system.
            </p>
          </div>
        </div>

        {/* Music Types */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 text-white mb-8">
          <h2 className="text-2xl font-bold mb-6">Types of Relaxing Music</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">Nature Sounds</h3>
              <ul className="space-y-2 text-indigo-100">
                <li>• Ocean waves and water sounds</li>
                <li>• Rain and thunder</li>
                <li>• Forest and bird songs</li>
                <li>• Wind and gentle breezes</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Instrumental Music</h3>
              <ul className="space-y-2 text-indigo-100">
                <li>• Classical and orchestral</li>
                <li>• Piano and soft melodies</li>
                <li>• Ambient and electronic</li>
                <li>• Traditional meditation music</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Relaxation Techniques */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Relaxation Techniques with Music</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Progressive Muscle Relaxation</h3>
              <ol className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="bg-indigo-100 text-indigo-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">1</span>
                  <span>Start with your toes and work up to your head</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-indigo-100 text-indigo-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">2</span>
                  <span>Tense each muscle group for 5 seconds</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-indigo-100 text-indigo-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">3</span>
                  <span>Release and feel the relaxation</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-indigo-100 text-indigo-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">4</span>
                  <span>Focus on the music while relaxing</span>
                </li>
              </ol>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Guided Breathing</h3>
              <ol className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <span className="bg-purple-100 text-purple-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">1</span>
                  <span>Find a comfortable position</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-purple-100 text-purple-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">2</span>
                  <span>Close your eyes and listen to the music</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-purple-100 text-purple-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">3</span>
                  <span>Breathe in for 4 counts, hold for 4, out for 6</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-purple-100 text-purple-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mr-3 mt-0.5">4</span>
                  <span>Let the music guide your breathing rhythm</span>
                </li>
              </ol>
            </div>
          </div>
        </div>

        {/* Audio Quality Tips */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">For the Best Experience</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
            <div className="flex items-center">
              <Volume2 className="w-4 h-4 text-blue-500 mr-2" />
              <span>Use headphones for immersive sound</span>
            </div>
            <div className="flex items-center">
              <Moon className="w-4 h-4 text-blue-500 mr-2" />
              <span>Dim the lights for better relaxation</span>
            </div>
            <div className="flex items-center">
              <Heart className="w-4 h-4 text-blue-500 mr-2" />
              <span>Find a quiet, comfortable space</span>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-8">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 max-w-2xl mx-auto">
            <p className="text-green-800">
              <strong>Tip:</strong> Make relaxation music a regular part of your self-care routine. Even just 10-15 minutes daily can significantly improve your mental well-being.
            </p>
          </div>
        </div>

        {/* Categories */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Music & Relaxation Categories</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {CONTENT_CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className="bg-white rounded-lg px-4 py-3 shadow hover:shadow-md transition-all hover:scale-105 text-left"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{category.icon}</span>
                  <span className="text-gray-800 font-medium">{category.name}</span>
                </div>
                <p className="text-gray-600 text-sm mt-1">{category.description}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Viewer Modal */}
      {selectedCategory && (
        <ContentViewer
          category={CONTENT_CATEGORIES.find(cat => cat.id === selectedCategory)!}
          isOpen={!!selectedCategory}
          onClose={() => setSelectedCategory(null)}
        />
      )}
    </div>
  );
}
