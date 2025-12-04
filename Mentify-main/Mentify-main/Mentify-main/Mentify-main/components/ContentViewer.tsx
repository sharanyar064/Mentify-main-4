"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Play, Music, FileText, Activity, Clock, ExternalLink } from "lucide-react";
import { ContentItem, Category } from "@/data/content";

interface ContentViewerProps {
  category: Category;
  isOpen: boolean;
  onClose: () => void;
}

export default function ContentViewer({ category, isOpen, onClose }: ContentViewerProps) {
  const [selectedContent, setSelectedContent] = useState<ContentItem | null>(null);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return <Play className="w-4 h-4" />;
      case 'audio': return <Music className="w-4 h-4" />;
      case 'article': return <FileText className="w-4 h-4" />;
      case 'exercise': return <Activity className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video': return 'bg-red-100 text-red-800';
      case 'audio': return 'bg-purple-100 text-purple-800';
      case 'article': return 'bg-blue-100 text-blue-800';
      case 'exercise': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 z-50 bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{category.icon}</span>
                  <div>
                    <h2 className="text-2xl font-bold">{category.name}</h2>
                    <p className="text-blue-100">{category.description}</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-white hover:bg-opacity-20 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 h-full overflow-y-auto">
              {selectedContent ? (
                <div className="space-y-6">
                  {/* Back button */}
                  <button
                    onClick={() => setSelectedContent(null)}
                    className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    ← Back to {category.name}
                  </button>

                  {/* Content Display */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${getTypeColor(selectedContent.type)}`}>
                        {getTypeIcon(selectedContent.type)}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">
                          {selectedContent.title}
                        </h3>
                        {selectedContent.duration && (
                          <div className="flex items-center gap-1 text-gray-600">
                            <Clock className="w-4 h-4" />
                            <span className="text-sm">{selectedContent.duration}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <p className="text-gray-700">{selectedContent.description}</p>

                    {/* Video/Audio Player */}
                    {selectedContent.type === 'video' && selectedContent.url.includes('youtube.com') && (
                      <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
                        <iframe
                          src={selectedContent.url}
                          title={selectedContent.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                        />
                      </div>
                    )}

                    {selectedContent.type === 'audio' && selectedContent.url.includes('youtube.com') && (
                      <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
                        <iframe
                          src={selectedContent.url}
                          title={selectedContent.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                          className="w-full h-full"
                        />
                      </div>
                    )}

                    {/* Article Content */}
                    {selectedContent.type === 'article' && (
                      <div className="bg-gray-50 rounded-lg p-6">
                        <h4 className="font-semibold text-gray-800 mb-3">Article Content</h4>
                        <div className="prose prose-sm max-w-none">
                          <p className="text-gray-700 leading-relaxed">
                            This is a placeholder for the article content. In a real implementation, 
                            this would contain the full article text or be loaded from a CMS.
                          </p>
                          <p className="text-gray-700 leading-relaxed mt-3">
                            The article would provide detailed information about {selectedContent.title.toLowerCase()}, 
                            including step-by-step instructions, tips, and additional resources.
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Exercise Instructions */}
                    {selectedContent.type === 'exercise' && (
                      <div className="bg-green-50 rounded-lg p-6">
                        <h4 className="font-semibold text-gray-800 mb-3">Exercise Instructions</h4>
                        <div className="space-y-3">
                          <div className="flex items-start gap-3">
                            <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">1</span>
                            <p className="text-gray-700">Find a comfortable position and close your eyes</p>
                          </div>
                          <div className="flex items-start gap-3">
                            <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">2</span>
                            <p className="text-gray-700">Focus on your breathing and let go of tension</p>
                          </div>
                          <div className="flex items-start gap-3">
                            <span className="bg-green-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">3</span>
                            <p className="text-gray-700">Follow the guided instructions in the video</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* External Link */}
                    {selectedContent.url.startsWith('http') && !selectedContent.url.includes('youtube.com') && (
                      <a
                        href={selectedContent.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Open External Link
                      </a>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800">Available Content</h3>
                  <div className="grid gap-4">
                    {category.content.map((item) => (
                      <motion.div
                        key={item.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedContent(item)}
                        className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all cursor-pointer"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-lg ${getTypeColor(item.type)}`}>
                            {getTypeIcon(item.type)}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-800">{item.title}</h4>
                            <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                            {item.duration && (
                              <div className="flex items-center gap-1 text-gray-500 text-xs mt-2">
                                <Clock className="w-3 h-3" />
                                <span>{item.duration}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
