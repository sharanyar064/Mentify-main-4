"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import toast, { Toaster } from "react-hot-toast";
import { BeatLoader } from "react-spinners";
import { TrendingUp, Brain, BarChart3, Eye, EyeOff } from "lucide-react";
import MentalHealthReport from "@/components/MentalHealthReport";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface AnalysisData {
  conditions: { condition: string; confidence: number }[];
  severity: number;
  sentiment: number;
  summary: string;
  recommendations: string[];
  perMessageSentiment: number[];
  totalMessages: number;
  averageSentiment: number;
  specificTips?: string[];
}

export default function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I'm here to provide a listening ear and emotional support. How are you feeling today? Feel free to share what's on your mind.",
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [showReport, setShowReport] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) {
      toast.error("Please enter a message");
      return;
    }

    const userMessage: Message = {
      role: "user",
      content: inputMessage.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/chatbot", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage.content,
          conversation_history: messages
        }),
      });

      const data = await response.json();

      if (data.error) {
        toast.error(data.error);
        return;
      }

      const assistantMessage: Message = {
        role: "assistant",
        content: data.response,
        timestamp: new Date()
      };

      setMessages(prev => {
        const updated = [...prev, assistantMessage];
        // Trigger analysis after at least 3 user messages
        const userCount = updated.filter(m => m.role === "user").length;
        if (userCount >= 3) {
          void analyzeConversation(updated);
        }
        return updated;
      });

    } catch (error) {
      toast.error("Something went wrong. Please try again later.");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const analyzeConversation = async (allMessages: Message[]) => {
    setIsAnalyzing(true);
    try {
      const res = await fetch("/api/chat/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          conversation_history: allMessages.map(m => ({ 
            role: m.role, 
            content: m.content 
          })) 
        })
      });
      const data = await res.json();
      if (data && !data.error) {
        setAnalysis(data);
        setShowReport(true);
        toast.success("Mental health analysis completed!");
      }
    } catch (e) {
      toast.error("Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReanalyze = async () => {
    await analyzeConversation(messages);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearConversation = () => {
    setMessages([
      {
        role: "assistant",
        content: "Hello! I'm here to provide a listening ear and emotional support. How are you feeling today? Feel free to share what's on your mind.",
        timestamp: new Date()
      }
    ]);
    setAnalysis(null);
    setShowReport(false);
  };

  const userMessageCount = messages.filter(m => m.role === "user").length;

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <Toaster />
      
      {/* Header */}
      <div className="bg-white shadow-sm border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/chatbot.png"
              alt="Chatbot"
              width={40}
              height={40}
              className="rounded-full"
            />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Mental Health Support</h1>
              <p className="text-sm text-gray-600">Your compassionate AI companion</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {analysis && (
              <button
                onClick={() => setShowReport(!showReport)}
                className="flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-colors"
              >
                {showReport ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                {showReport ? 'Hide' : 'Show'} Analysis
              </button>
            )}
            <button
              onClick={clearConversation}
              className="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 rounded-md transition-colors"
            >
              New Chat
            </button>
          </div>
        </div>
      </div>

      {/* Analysis Progress */}
      {isAnalyzing && (
        <div className="bg-blue-50 border-b px-6 py-3">
          <div className="flex items-center gap-3">
            <BeatLoader size={8} color="#3B82F6" />
            <span className="text-blue-700 font-medium">Analyzing conversation for mental health patterns...</span>
          </div>
        </div>
      )}

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                message.role === "user"
                  ? "bg-blue-500 text-white"
                  : "bg-white text-gray-800 shadow-sm border"
              }`}
            >
              <div className="whitespace-pre-wrap">{message.content}</div>
              <div className={`text-xs mt-2 ${
                message.role === "user" ? "text-blue-100" : "text-gray-500"
              }`}>
                {message.timestamp.toLocaleTimeString()}
              </div>
            </div>
          </div>
        ))}
        
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-800 shadow-sm border px-4 py-3 rounded-lg">
              <BeatLoader size={8} color="#6b7280" />
            </div>
          </div>
        )}

        {/* Analysis Report */}
        {analysis && showReport && (
          <div className="my-4">
            <MentalHealthReport 
              analysis={analysis} 
              onReanalyze={handleReanalyze}
              isAnalyzing={isAnalyzing}
            />
          </div>
        )}

        {/* Analysis Prompt */}
        {userMessageCount >= 2 && userMessageCount < 3 && !analysis && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <Brain className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-blue-800 font-medium">One more message to unlock analysis</p>
                <p className="text-blue-600 text-sm">After your next message, I'll analyze our conversation and provide insights about your mental health patterns.</p>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white border-t px-6 py-4">
        <div className="flex gap-3">
          <textarea
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message here... (Press Enter to send)"
            className="flex-1 resize-none border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            rows={2}
            disabled={loading}
          />
          <button
            onClick={handleSendMessage}
            disabled={loading || !inputMessage.trim()}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white rounded-lg transition-colors disabled:cursor-not-allowed"
          >
            {loading ? (
              <BeatLoader size={8} color="white" />
            ) : (
              <Image src="/send.svg" alt="Send" width={20} height={20} />
            )}
          </button>
        </div>
        
        {/* Disclaimer */}
        <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            <strong>⚠️ Important:</strong> This chatbot provides emotional support but is not a replacement for professional mental health care. 
            In case of emergency, please contact emergency services or a mental health professional.
          </p>
        </div>
      </div>
    </div>
  );
}