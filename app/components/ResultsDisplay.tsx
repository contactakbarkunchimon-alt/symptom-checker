'use client';

import { Activity, Brain, Heart } from 'lucide-react';

interface AnalysisResult {
  possibleConditions: string[];
  severity: 'low' | 'medium' | 'high';
  recommendations: string[];
  disclaimer: string;
}

interface ResultsDisplayProps {
  results: AnalysisResult;
  selectedSymptoms: string[];
}

export default function ResultsDisplay({ results, selectedSymptoms }: ResultsDisplayProps) {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-green-600 bg-green-100 border-green-200';
      case 'medium': return 'text-yellow-600 bg-yellow-100 border-yellow-200';
      case 'high': return 'text-red-600 bg-red-100 border-red-200';
      default: return 'text-gray-600 bg-gray-100 border-gray-200';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'low': return <Activity className="w-5 h-5 text-green-600" />;
      case 'medium': return <Activity className="w-5 h-5 text-yellow-600" />;
      case 'high': return <Activity className="w-5 h-5 text-red-600" />;
      default: return <Activity className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
        <Brain className="w-6 h-6 text-green-600" />
        Analysis Results
      </h2>

      <div className="space-y-6">
        {/* Selected Symptoms Summary */}
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <h3 className="font-medium text-blue-800 mb-3 flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Analyzed Symptoms
          </h3>
          <div className="flex flex-wrap gap-2">
            {selectedSymptoms.map((symptomId) => (
              <span
                key={symptomId}
                className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
              >
                {symptomId.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </span>
            ))}
          </div>
        </div>

        {/* Severity Level */}
        <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <h3 className="font-medium text-gray-800 mb-3 flex items-center gap-2">
            {getSeverityIcon(results.severity)}
            Severity Assessment
          </h3>
          <div className="flex items-center gap-3">
            <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium border ${getSeverityColor(results.severity)}`}>
              {results.severity.charAt(0).toUpperCase() + results.severity.slice(1)} Risk
            </span>
            <span className="text-sm text-gray-600">
              {results.severity === 'low' && 'Generally manageable with self-care'}
              {results.severity === 'medium' && 'May require medical attention'}
              {results.severity === 'high' && 'Seek immediate medical attention'}
            </span>
          </div>
        </div>

        {/* Possible Conditions */}
        <div>
          <h3 className="font-medium text-gray-800 mb-3 flex items-center gap-2">
            <Brain className="w-5 h-5 text-blue-600" />
            Possible Conditions
          </h3>
          <div className="grid gap-3">
            {results.possibleConditions.map((condition, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                <div>
                  <span className="text-gray-800 font-medium">{condition}</span>
                  <p className="text-sm text-gray-600 mt-1">
                    {getConditionDescription(condition)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommendations */}
        <div>
          <h3 className="font-medium text-gray-800 mb-3 flex items-center gap-2">
            <Heart className="w-5 h-5 text-green-600" />
            Recommended Actions
          </h3>
          <div className="space-y-3">
            {results.recommendations.map((recommendation, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
                <Heart className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-gray-800">{recommendation}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Tips */}
        <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
          <h3 className="font-medium text-indigo-800 mb-3 flex items-center gap-2">
            <Heart className="w-5 h-5" />
            General Health Tips
          </h3>
          <ul className="text-sm text-indigo-700 space-y-1">
            <li>• Maintain a healthy diet and stay hydrated</li>
            <li>• Get adequate sleep and rest</li>
            <li>• Practice stress management techniques</li>
            <li>• Keep track of your symptoms and their progression</li>
            <li>• Don&apos;t hesitate to seek professional medical advice</li>
          </ul>
        </div>

        {/* Disclaimer */}
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h3 className="font-medium text-yellow-800 mb-2 flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Important Disclaimer
          </h3>
          <p className="text-yellow-700 text-sm leading-relaxed">
            {results.disclaimer}
          </p>
          <div className="mt-3 p-3 bg-yellow-100 rounded border border-yellow-300">
            <p className="text-yellow-800 text-xs font-medium">
              🚨 Seek immediate medical attention if you experience:
            </p>
            <ul className="text-yellow-700 text-xs mt-2 space-y-1">
              <li>• Severe or worsening symptoms</li>
              <li>• Difficulty breathing or chest pain</li>
              <li>• Severe abdominal pain</li>
              <li>• Confusion or altered mental state</li>
              <li>• High fever that doesn&apos;t respond to treatment</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function getConditionDescription(condition: string): string {
  const descriptions: Record<string, string> = {
    'Common cold': 'Viral upper respiratory infection with mild symptoms',
    'Flu': 'Influenza virus infection with more severe symptoms than cold',
    'Gastroenteritis': 'Inflammation of stomach and intestines, often viral',
    'Food poisoning': 'Illness caused by contaminated food or water',
    'Tension headache': 'Stress-related headache with band-like pressure',
    'Indigestion': 'Discomfort in upper abdomen after eating',
    'Upper respiratory infection': 'Infection affecting nose, throat, and airways',
    'Seasonal illness': 'Common illness patterns related to seasonal changes',
    'Stress-related symptoms': 'Physical symptoms caused by stress and anxiety',
    'Mild infection': 'Localized infection with minimal systemic effects',
    'Dehydration': 'Insufficient body fluids affecting normal function',
    'Eye strain': 'Fatigue from prolonged use of digital devices',
    'Viral infection': 'Infection caused by various viruses',
    'Bacterial infection': 'Infection caused by bacteria, may require antibiotics'
  };

  return descriptions[condition] || 'Condition that may require medical evaluation';
}
