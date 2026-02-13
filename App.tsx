import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AnalysisForm } from './components/AnalysisForm';
import { ResultDashboard } from './components/ResultDashboard';
import { LandingPage } from './components/LandingPage';
import { AdminDashboard } from './components/AdminDashboard';
import { SavedIdeas } from './components/SavedIdeas';
import { Creators } from './components/Creators';
import { ContactSection } from './components/ContactSection';
import { StartupInput, AnalysisResult, AnalysisHistoryItem } from './types';
import { analyzeStartup } from './services/gemini';
import { ChevronRight } from 'lucide-react';

type View = 'landing' | 'analysis' | 'admin' | 'saved';

export default function App() {
  const [view, setView] = useState<View>('landing');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [currentStartupName, setCurrentStartupName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<AnalysisHistoryItem[]>([]);

  const handleStartAnalysis = () => {
    setView('analysis');
    setResult(null);
    setCurrentStartupName("");
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHome = () => {
    setView('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handleNavigateAdmin = () => {
    setView('admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSaved = () => {
    setView('saved');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnalysis = async (input: StartupInput) => {
    setLoading(true);
    setError(null);
    setCurrentStartupName(input.name);
    try {
      const data = await analyzeStartup(input);
      setResult(data);
      
      // Add to history
      const newHistoryItem: AnalysisHistoryItem = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        input: input,
        result: data
      };
      setHistory(prev => [newHistoryItem, ...prev]);

    } catch (err) {
      console.error(err);
      setError("We encountered an error analyzing your startup. Please ensure your API key is correct and try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetAnalysis = () => {
    setResult(null);
    setCurrentStartupName("");
    setView('analysis');
  };

  const handleDeleteHistory = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const handleViewHistory = (item: AnalysisHistoryItem) => {
    setResult(item.result);
    setCurrentStartupName(item.input.name);
    setView('analysis');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-decathlon-text">
      <Navbar 
        onHomeClick={handleNavigateHome} 
        onAdminClick={handleNavigateAdmin} 
        onSavedIdeasClick={handleNavigateSaved}
        savedCount={history.length}
      />

      <main className="flex-grow w-full bg-gray-50 flex flex-col">
        {view === 'landing' ? (
          <LandingPage onStart={handleStartAnalysis} />
        ) : view === 'admin' ? (
          <div className="px-4 md:px-8 py-8 md:py-12 flex-grow animate-fade-in">
             <div className="max-w-7xl mx-auto mb-6 text-xs text-gray-500 flex items-center space-x-2">
                <span className="hover:underline cursor-pointer" onClick={handleNavigateHome}>Home</span>
                <ChevronRight className="w-3 h-3" />
                <span className="font-bold text-gray-800">Admin Dashboard</span>
            </div>
            <AdminDashboard 
                history={history} 
                onDelete={handleDeleteHistory}
                onView={handleViewHistory}
            />
          </div>
        ) : view === 'saved' ? (
            <div className="px-4 md:px-8 py-8 md:py-12 flex-grow animate-fade-in">
                <div className="max-w-7xl mx-auto mb-6 text-xs text-gray-500 flex items-center space-x-2">
                    <span className="hover:underline cursor-pointer" onClick={handleNavigateHome}>Home</span>
                    <ChevronRight className="w-3 h-3" />
                    <span className="font-bold text-gray-800">Saved Ideas</span>
                </div>
                <SavedIdeas 
                    history={history} 
                    onDelete={handleDeleteHistory}
                    onView={handleViewHistory}
                    onStartNew={handleStartAnalysis}
                />
            </div>
        ) : (
          <div className="px-4 md:px-8 py-8 md:py-12 flex-grow animate-fade-in">
             {/* Breadcrumbs - Decathlon Style */}
            <div className="max-w-7xl mx-auto mb-6 text-xs text-gray-500 flex items-center space-x-2">
                <span className="hover:underline cursor-pointer" onClick={handleNavigateHome}>Home</span>
                <ChevronRight className="w-3 h-3" />
                <span className="hover:underline cursor-pointer" onClick={resetAnalysis}>Startups</span>
                <ChevronRight className="w-3 h-3" />
                <span className="font-bold text-gray-800">{result ? currentStartupName : 'New Analysis'}</span>
            </div>

            {error && (
                <div className="max-w-4xl mx-auto mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <strong className="font-bold">Error: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            )}

            {!result ? (
                <>
                    <div className="text-center mb-10 max-w-2xl mx-auto">
                        <h1 className="text-3xl md:text-5xl font-condensed font-bold text-decathlon-blue uppercase italic mb-4">
                            Validate Your Vision
                        </h1>
                        <p className="text-gray-600 text-lg">
                            Use our AI-powered tool to get instant feedback, market analysis, and success probability for your next big idea.
                        </p>
                    </div>
                    <AnalysisForm onSubmit={handleAnalysis} isLoading={loading} />
                </>
            ) : (
                <ResultDashboard result={result} startupName={currentStartupName} />
            )}
          </div>
        )}
      </main>

      <Creators />
      <ContactSection />
      <Footer />
    </div>
  );
}