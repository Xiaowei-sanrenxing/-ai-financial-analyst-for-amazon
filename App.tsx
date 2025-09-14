import React, { useState, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { ResultPanel } from './components/ResultPanel';
import { generateFinancialAnalysis } from './services/geminiService';
import type { FinancialData, AnalysisResult } from './types';
import { INITIAL_FINANCIAL_DATA } from './constants';


function App() {
  const [formData, setFormData] = useState<FinancialData>(INITIAL_FINANCIAL_DATA);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateAnalysis = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);
    try {
      const result = await generateFinancialAnalysis(formData);
      setAnalysisResult(result);
    } catch (e) {
      if (e instanceof Error) {
        setError(`Failed to generate analysis: ${e.message}`);
      } else {
        setError('An unknown error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [formData]);

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-stone-800 font-sans">
      <header className="border-b border-stone-200/80 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-3 flex justify-between items-center">
          <h1 className="text-xl font-bold text-stone-700">AI Financial Analyst</h1>
          <div className="flex items-center space-x-4">
             <span className="text-sm text-stone-500 hidden sm:inline">for Amazon Sellers</span>
            <img src="https://picsum.photos/id/237/32/32" alt="User" className="w-8 h-8 rounded-full" />
          </div>
        </div>
      </header>
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 xl:col-span-3">
            <Sidebar 
              formData={formData}
              setFormData={setFormData}
              onGenerate={handleGenerateAnalysis}
              isLoading={isLoading}
            />
          </div>
          <div className="lg:col-span-8 xl:col-span-9">
            <ResultPanel 
              result={analysisResult}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
