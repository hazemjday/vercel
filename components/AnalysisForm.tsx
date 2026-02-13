import React, { useState } from 'react';
import { StartupInput, INDUSTRIES } from '../types';
import { ChevronRight, Zap } from 'lucide-react';

interface Props {
  onSubmit: (data: StartupInput) => void;
  isLoading: boolean;
}

export const AnalysisForm: React.FC<Props> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<StartupInput>({
    name: '',
    industry: INDUSTRIES[0],
    problem: '',
    solution: '',
    targetAudience: '',
    businessModel: '',
    usp: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-md shadow-card p-6 md:p-10 mb-8">
        <div className="flex items-center space-x-3 mb-6 border-b pb-4">
            <div className="bg-decathlon-yellow p-2 rounded-full">
                <Zap className="text-decathlon-blue w-6 h-6 fill-current" />
            </div>
            <h2 className="text-2xl md:text-3xl font-condensed font-bold text-decathlon-blue uppercase italic">
                Describe Your Idea
            </h2>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">Startup Name</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. EcoDash"
                className="w-full border border-gray-300 p-3 rounded-sm focus:ring-2 focus:ring-decathlon-blue focus:border-transparent outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">Industry</label>
              <select
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-sm focus:ring-2 focus:ring-decathlon-blue focus:border-transparent outline-none transition-all bg-white"
              >
                {INDUSTRIES.map(ind => <option key={ind} value={ind}>{ind}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">The Problem</label>
            <p className="text-xs text-gray-500 mb-2">What pain point are you solving? Be specific.</p>
            <textarea
              name="problem"
              required
              rows={3}
              value={formData.problem}
              onChange={handleChange}
              placeholder="e.g. Small businesses struggle to track their carbon footprint affordably..."
              className="w-full border border-gray-300 p-3 rounded-sm focus:ring-2 focus:ring-decathlon-blue focus:border-transparent outline-none transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">The Solution</label>
            <p className="text-xs text-gray-500 mb-2">How does your product solve the problem?</p>
            <textarea
              name="solution"
              required
              rows={3}
              value={formData.solution}
              onChange={handleChange}
              placeholder="e.g. An AI-powered dashboard that integrates with accounting software to auto-calculate emissions..."
              className="w-full border border-gray-300 p-3 rounded-sm focus:ring-2 focus:ring-decathlon-blue focus:border-transparent outline-none transition-all resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">Target Audience</label>
                <input
                    type="text"
                    name="targetAudience"
                    required
                    value={formData.targetAudience}
                    onChange={handleChange}
                    placeholder="e.g. SME owners in Europe"
                    className="w-full border border-gray-300 p-3 rounded-sm focus:ring-2 focus:ring-decathlon-blue focus:border-transparent outline-none transition-all"
                />
            </div>
            <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">Unique Selling Proposition</label>
                <input
                    type="text"
                    name="usp"
                    required
                    value={formData.usp}
                    onChange={handleChange}
                    placeholder="e.g. 10x cheaper than consultants"
                    className="w-full border border-gray-300 p-3 rounded-sm focus:ring-2 focus:ring-decathlon-blue focus:border-transparent outline-none transition-all"
                />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">Business Model</label>
            <textarea
              name="businessModel"
              required
              rows={2}
              value={formData.businessModel}
              onChange={handleChange}
              placeholder="e.g. Subscription SaaS (Freemium model)"
              className="w-full border border-gray-300 p-3 rounded-sm focus:ring-2 focus:ring-decathlon-blue focus:border-transparent outline-none transition-all resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full bg-decathlon-yellow text-decathlon-blue font-bold uppercase text-lg py-4 rounded-sm shadow-md hover:bg-yellow-400 hover:shadow-lg transition-all flex items-center justify-center space-x-2 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {isLoading ? (
                <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-decathlon-blue" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Analyzing...</span>
                </>
            ) : (
                <>
                    <span>Analyze Profitability</span>
                    <ChevronRight className="w-6 h-6" />
                </>
            )}
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-md shadow-card text-center">
             <div className="text-decathlon-blue font-bold text-3xl mb-2">24/7</div>
             <div className="text-sm text-gray-600 font-medium uppercase">Instant Analysis</div>
        </div>
        <div className="bg-white p-6 rounded-md shadow-card text-center">
             <div className="text-decathlon-blue font-bold text-3xl mb-2">AI</div>
             <div className="text-sm text-gray-600 font-medium uppercase">Powered by Gemini</div>
        </div>
        <div className="bg-white p-6 rounded-md shadow-card text-center">
             <div className="text-decathlon-blue font-bold text-3xl mb-2">100%</div>
             <div className="text-sm text-gray-600 font-medium uppercase">Free to Use</div>
        </div>
      </div>
    </div>
  );
};