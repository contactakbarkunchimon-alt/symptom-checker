'use client';

import { useState } from 'react';
import { Activity, Brain, Heart } from 'lucide-react';
import SymptomAnalyzer from './components/SymptomAnalyzer';
import ResultsDisplay from './components/ResultsDisplay';

interface Symptom {
  id: string;
  name: string;
  category: string;
}

interface AnalysisResult {
  possibleConditions: string[];
  severity: 'low' | 'medium' | 'high';
  recommendations: string[];
  disclaimer: string;
}

const symptoms: Symptom[] = [
  // General symptoms
  { id: 'fever', name: 'Fever', category: 'General' },
  { id: 'fatigue', name: 'Fatigue', category: 'General' },
  { id: 'headache', name: 'Headache', category: 'General' },
  { id: 'nausea', name: 'Nausea', category: 'General' },
  { id: 'dizziness', name: 'Dizziness', category: 'General' },
  { id: 'weight_loss', name: 'Unexplained weight loss', category: 'General' },
  { id: 'night_sweats', name: 'Night sweats', category: 'General' },
  
  // Respiratory symptoms
  { id: 'cough', name: 'Cough', category: 'Respiratory' },
  { id: 'shortness_breath', name: 'Shortness of breath', category: 'Respiratory' },
  { id: 'chest_pain', name: 'Chest pain', category: 'Respiratory' },
  { id: 'sore_throat', name: 'Sore throat', category: 'Respiratory' },
  { id: 'runny_nose', name: 'Runny nose', category: 'Respiratory' },
  
  // Digestive symptoms
  { id: 'abdominal_pain', name: 'Abdominal pain', category: 'Digestive' },
  { id: 'diarrhea', name: 'Diarrhea', category: 'Digestive' },
  { id: 'constipation', name: 'Constipation', category: 'Digestive' },
  { id: 'bloating', name: 'Bloating', category: 'Digestive' },
  { id: 'heartburn', name: 'Heartburn', category: 'Digestive' },
  
  // Neurological symptoms
  { id: 'memory_loss', name: 'Memory loss', category: 'Neurological' },
  { id: 'confusion', name: 'Confusion', category: 'Neurological' },
  { id: 'numbness', name: 'Numbness or tingling', category: 'Neurological' },
  { id: 'seizures', name: 'Seizures', category: 'Neurological' },
  { id: 'vision_changes', name: 'Vision changes', category: 'Neurological' },
  
  // Musculoskeletal symptoms
  { id: 'joint_pain', name: 'Joint pain', category: 'Musculoskeletal' },
  { id: 'muscle_weakness', name: 'Muscle weakness', category: 'Musculoskeletal' },
  { id: 'back_pain', name: 'Back pain', category: 'Musculoskeletal' },
  { id: 'swelling', name: 'Swelling', category: 'Musculoskeletal' },
  
  // Skin symptoms
  { id: 'rash', name: 'Rash', category: 'Skin' },
  { id: 'itching', name: 'Itching', category: 'Skin' },
  { id: 'bruising', name: 'Easy bruising', category: 'Skin' },
  { id: 'hair_loss', name: 'Hair loss', category: 'Skin' },
  
  // Urinary symptoms
  { id: 'frequent_urination', name: 'Frequent urination', category: 'Urinary' },
  { id: 'painful_urination', name: 'Painful urination', category: 'Urinary' },
  { id: 'blood_urine', name: 'Blood in urine', category: 'Urinary' },
];

export default function Home() {
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const toggleSymptom = (symptomId: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptomId) 
        ? prev.filter(id => id !== symptomId)
        : [...prev, symptomId]
    );
  };

  const handleAnalysisResults = (analysisResults: AnalysisResult) => {
    setResults(analysisResults);
    setError(null);
  };

  const handleAnalysisError = (errorMessage: string) => {
    setError(errorMessage);
    setResults(null);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'General': return <Activity className="w-4 h-4" />;
      case 'Respiratory': return <Brain className="w-4 h-4" />;
      case 'Digestive': return <Heart className="w-4 h-4" />;
      case 'Neurological': return <Brain className="w-4 h-4" />;
      case 'Musculoskeletal': return <Activity className="w-4 h-4" />;
      case 'Skin': return <Heart className="w-4 h-4" />;
      case 'Urinary': return <Heart className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Health Symptom Checker
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select your symptoms and get AI-powered health insights. Remember, this is for informational purposes only and should not replace professional medical advice.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Symptom Selection */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
              <Activity className="w-6 h-6 text-blue-600" />
              Select Your Symptoms
            </h2>
            
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-4">
                Selected: {selectedSymptoms.length} symptom{selectedSymptoms.length !== 1 ? 's' : ''}
              </p>
              
              {selectedSymptoms.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedSymptoms.map(symptomId => {
                    const symptom = symptoms.find(s => s.id === symptomId);
                    return symptom ? (
                      <span
                        key={symptomId}
                        className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                      >
                        {symptom.name}
                        <button
                          onClick={() => toggleSymptom(symptomId)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          ×
                        </button>
                      </span>
                    ) : null;
                  })}
                </div>
              )}
            </div>

            <div className="space-y-4 max-h-96 overflow-y-auto">
              {Object.entries(
                symptoms.reduce((acc, symptom) => {
                  if (!acc[symptom.category]) acc[symptom.category] = [];
                  acc[symptom.category].push(symptom);
                  return acc;
                }, {} as Record<string, Symptom[]>)
              ).map(([category, categorySymptoms]) => (
                <div key={category} className="border border-gray-200 rounded-lg p-4">
                  <h3 className="font-medium text-gray-700 mb-3 flex items-center gap-2">
                    {getCategoryIcon(category)}
                    {category}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {categorySymptoms.map(symptom => (
                      <label
                        key={symptom.id}
                        className="flex items-center gap-2 cursor-pointer hover:bg-gray-50 p-2 rounded"
                      >
                        <input
                          type="checkbox"
                          checked={selectedSymptoms.includes(symptom.id)}
                          onChange={() => toggleSymptom(symptom.id)}
                          className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                        />
                        <span className="text-sm text-gray-700">{symptom.name}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {error && (
              <div className="mt-4 p-3 bg-red-100 border border-red-300 rounded-lg">
                <p className="text-red-700 text-sm">{error}</p>
              </div>
            )}
          </div>

          {/* Right Column - Analysis or Results */}
          <div>
            {!results ? (
              <SymptomAnalyzer
                selectedSymptoms={selectedSymptoms}
                symptoms={symptoms}
                onResults={handleAnalysisResults}
                onError={handleAnalysisError}
              />
            ) : (
              <ResultsDisplay
                results={results}
                selectedSymptoms={selectedSymptoms}
              />
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-500 text-sm">
          <p>
            This application is for educational purposes only. Always consult with a healthcare professional for medical advice.
          </p>
        </div>
      </div>
    </div>
  );
}
