"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from "recharts";
import { 
  Brain, TrendingUp, AlertTriangle, Heart, RefreshCw, 
  Activity, BarChart3, PieChart as PieChartIcon 
} from "lucide-react";

interface Condition {
  condition: string;
  confidence: number;
}

interface AnalysisData {
  conditions: Condition[];
  severity: number;
  sentiment: number;
  summary: string;
  recommendations: string[];
  perMessageSentiment: number[];
  totalMessages: number;
  averageSentiment: number;
  specificTips?: string[];
}

interface MentalHealthReportProps {
  analysis: AnalysisData;
  onReanalyze: () => void;
  isAnalyzing?: boolean;
}

const COLORS = ['#A0E7E5', '#B4F8C8', '#FBE7C6', '#FFB6C1', '#DDA0DD', '#98FB98'];

export default function MentalHealthReport({ 
  analysis, 
  onReanalyze, 
  isAnalyzing = false 
}: MentalHealthReportProps) {
  const [chartType, setChartType] = useState<'bar' | 'pie'>('bar');

  const getSeverityColor = (severity: number) => {
    if (severity >= 80) return 'text-red-600';
    if (severity >= 60) return 'text-orange-600';
    if (severity >= 40) return 'text-yellow-600';
    if (severity >= 20) return 'text-blue-600';
    return 'text-green-600';
  };

  const getSeverityLabel = (severity: number) => {
    if (severity >= 80) return 'Crisis';
    if (severity >= 60) return 'Severe';
    if (severity >= 40) return 'Moderate';
    if (severity >= 20) return 'Mild';
    return 'Minimal';
  };

  const getSentimentEmoji = (sentiment: number) => {
    if (sentiment >= 0.5) return '😊';
    if (sentiment >= 0) return '😐';
    if (sentiment >= -0.5) return '😔';
    return '😢';
  };

  const chartData = analysis.conditions.map((cond, index) => ({
    name: cond.condition,
    value: cond.confidence,
    color: COLORS[index % COLORS.length]
  }));

  const sentimentData = analysis.perMessageSentiment.map((sentiment, index) => ({
    message: `M${index + 1}`,
    sentiment: (sentiment + 1) * 50, // Convert -1,1 to 0,100
    raw: sentiment
  }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-6 shadow-xl border border-blue-200"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500 p-2 rounded-full">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-800">Mental Health Analysis Report</h3>
            <p className="text-sm text-gray-600">Based on {analysis.totalMessages} messages</p>
          </div>
        </div>
        <button
          onClick={onReanalyze}
          disabled={isAnalyzing}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white rounded-lg transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
          Reanalyze
        </button>
      </div>

      {/* Key Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{analysis.totalMessages}</div>
          <div className="text-sm text-gray-600">Messages</div>
        </div>
        <div className="bg-white rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-green-600">
            {getSentimentEmoji(analysis.averageSentiment)}
          </div>
          <div className="text-sm text-gray-600">Sentiment</div>
        </div>
        <div className="bg-white rounded-lg p-4 text-center">
          <div className={`text-2xl font-bold ${getSeverityColor(analysis.severity)}`}>
            {analysis.severity}
          </div>
          <div className="text-sm text-gray-600">Severity</div>
        </div>
        <div className="bg-white rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-purple-600">
            {getSeverityLabel(analysis.severity)}
          </div>
          <div className="text-sm text-gray-600">Level</div>
        </div>
      </div>

      {/* Condition Predictions */}
      <div className="bg-white rounded-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Predicted Conditions
          </h4>
          <div className="flex gap-2">
            <button
              onClick={() => setChartType('bar')}
              className={`p-2 rounded ${chartType === 'bar' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-600'}`}
            >
              <BarChart3 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setChartType('pie')}
              className={`p-2 rounded ${chartType === 'pie' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-600'}`}
            >
              <PieChartIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'bar' ? (
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}%`, 'Confidence']} />
                <Bar dataKey="value" fill="#3B82F6" />
              </BarChart>
            ) : (
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Confidence']} />
              </PieChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Sentiment Trend */}
      <div className="bg-white rounded-lg p-6 mb-6">
        <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5" />
          Sentiment Trend
        </h4>
        <div className="h-32">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sentimentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="message" />
              <YAxis domain={[0, 100]} />
              <Tooltip 
                formatter={(value, name, props) => [
                  `${props.payload.raw.toFixed(2)}`, 
                  'Sentiment'
                ]} 
              />
              <Line 
                type="monotone" 
                dataKey="sentiment" 
                stroke="#10B981" 
                strokeWidth={2}
                dot={{ fill: '#10B981', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary and Recommendations */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg p-6">
          <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-3">
            <Activity className="w-5 h-5" />
            Analysis Summary
          </h4>
          <p className="text-gray-700 text-sm leading-relaxed">{analysis.summary}</p>
        </div>

        <div className="bg-white rounded-lg p-6">
          <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-3">
            <Heart className="w-5 h-5" />
            Self-Care Recommendations
          </h4>
          <ul className="space-y-2">
            {analysis.recommendations.slice(0, 4).map((rec, index) => (
              <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                <span className="text-blue-500 mt-1">•</span>
                {rec}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Specific Tips for Top Condition */}
      {analysis.specificTips && analysis.specificTips.length > 0 && (
        <div className="mt-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6">
          <h4 className="text-lg font-semibold text-gray-800 flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5" />
            Specific Tips for {analysis.conditions[0]?.condition}
          </h4>
          <div className="grid md:grid-cols-2 gap-3">
            {analysis.specificTips.map((tip, index) => (
              <div key={index} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-purple-500 mt-1">•</span>
                {tip}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-sm text-yellow-800">
          <strong>⚠️ Important:</strong> This analysis is for informational purposes only and should not replace professional medical advice. 
          If you're experiencing a mental health crisis, please contact emergency services or a mental health professional immediately.
        </p>
      </div>
    </motion.div>
  );
}
