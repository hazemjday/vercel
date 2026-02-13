import React from 'react';
import { AnalysisResult } from '../types';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { CheckCircle, AlertTriangle, Lightbulb, TrendingUp, Users, ShieldAlert, Star } from 'lucide-react';

interface Props {
  result: AnalysisResult;
  startupName: string;
}

export const ResultDashboard: React.FC<Props> = ({ result, startupName }) => {
  
  const getScoreColor = (score: number) => {
    if (score >= 80) return '#0082C3'; // Decathlon Blue
    if (score >= 50) return '#FFEA28'; // Decathlon Yellow
    return '#E11D48'; // Red
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
      
      {/* Header Section: Product Title & Price (Success Score) */}
      <div className="bg-white rounded-md shadow-card p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
           <div className="text-sm text-gray-500 font-bold uppercase tracking-wider mb-1">Analysis Report</div>
           <h1 className="text-3xl md:text-5xl font-condensed font-bold text-decathlon-blue italic uppercase mb-2">{startupName}</h1>
           <p className="text-lg text-gray-600 italic">"{result.tagline}"</p>
        </div>
        
        <div className="mt-6 md:mt-0 flex flex-col items-end">
             <div className="flex items-baseline">
                <span className="text-6xl md:text-7xl font-bold text-decathlon-blue tracking-tighter">{result.successPercentage}%</span>
             </div>
             <span className="text-sm font-bold bg-decathlon-yellow text-decathlon-blue px-3 py-1 rounded-full uppercase">
                 Success Probability
             </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Visuals & Metrics */}
        <div className="lg:col-span-2 space-y-8">
            
            {/* Main Summary Card */}
            <div className="bg-white rounded-md shadow-card p-6 border-l-4 border-decathlon-blue">
                <h3 className="font-bold text-xl uppercase mb-4 flex items-center">
                    <TrendingUp className="w-6 h-6 mr-2 text-decathlon-blue" />
                    Executive Summary
                </h3>
                <p className="text-gray-700 leading-relaxed text-lg">
                    {result.summary}
                </p>
            </div>

            {/* Metrics Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-md shadow-card p-6 flex flex-col items-center">
                    <h4 className="font-bold text-gray-700 uppercase mb-4 text-sm">Performance Radar</h4>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={result.metrics}>
                            <PolarGrid />
                            <PolarAngleAxis dataKey="name" tick={{ fontSize: 10, fill: '#666', fontWeight: 'bold' }} />
                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                            <Radar
                                name="Score"
                                dataKey="score"
                                stroke="#0082C3"
                                fill="#0082C3"
                                fillOpacity={0.5}
                            />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded-md shadow-card p-6">
                    <h4 className="font-bold text-gray-700 uppercase mb-4 text-sm">Metric Breakdown</h4>
                    <div className="h-64 w-full">
                         <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={result.metrics} layout="vertical" margin={{ left: 40, right: 20 }}>
                                <XAxis type="number" domain={[0, 100]} hide />
                                <YAxis dataKey="name" type="category" width={80} tick={{fontSize: 10, fontWeight: 'bold'}} interval={0} />
                                <Tooltip cursor={{fill: 'transparent'}} />
                                <Bar dataKey="score" barSize={20} radius={[0, 4, 4, 0]}>
                                    {result.metrics.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={getScoreColor(entry.score)} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Detailed Lists */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-md shadow-card p-6">
                    <h4 className="font-bold text-green-700 uppercase mb-4 flex items-center border-b pb-2">
                        <CheckCircle className="w-5 h-5 mr-2" /> Strengths
                    </h4>
                    <ul className="space-y-3">
                        {result.strengths.map((s, i) => (
                            <li key={i} className="flex items-start text-sm text-gray-700">
                                <span className="mr-2 text-green-500 font-bold">•</span>
                                {s}
                            </li>
                        ))}
                    </ul>
                </div>
                
                <div className="bg-white rounded-md shadow-card p-6">
                    <h4 className="font-bold text-red-600 uppercase mb-4 flex items-center border-b pb-2">
                        <AlertTriangle className="w-5 h-5 mr-2" /> Risks & Weaknesses
                    </h4>
                    <ul className="space-y-3">
                        {result.weaknesses.map((w, i) => (
                            <li key={i} className="flex items-start text-sm text-gray-700">
                                <span className="mr-2 text-red-500 font-bold">•</span>
                                {w}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Opportunities */}
            <div className="bg-decathlon-blue text-white rounded-md shadow-card p-6">
                 <h4 className="font-bold text-decathlon-yellow uppercase mb-4 flex items-center text-lg">
                    <Lightbulb className="w-6 h-6 mr-2" /> Strategic Opportunities
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {result.opportunities.map((opp, i) => (
                        <div key={i} className="bg-white/10 p-4 rounded-sm backdrop-blur-sm border border-white/20">
                            <p className="text-sm font-medium">{opp}</p>
                        </div>
                    ))}
                </div>
            </div>

        </div>

        {/* Right Column: Persona & Competitors (Side panel style) */}
        <div className="space-y-8">
            
            {/* Persona Reaction (Reviews Style) */}
            <div className="bg-white rounded-md shadow-card p-6">
                <div className="flex items-center justify-between mb-4 border-b pb-4">
                    <h4 className="font-bold text-gray-700 uppercase flex items-center">
                        <Users className="w-5 h-5 mr-2" /> Market Persona
                    </h4>
                    <div className="flex text-decathlon-yellow">
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current" />
                        <Star className="w-4 h-4 fill-current opacity-50" />
                    </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-sm italic text-gray-600 relative">
                    <span className="absolute top-2 left-2 text-4xl text-gray-300 font-serif">"</span>
                    <p className="relative z-10 pt-4 px-2 text-sm leading-relaxed">
                        {result.personaReaction}
                    </p>
                </div>
            </div>

            {/* Competitors (Similar Products Style) */}
            <div className="bg-white rounded-md shadow-card overflow-hidden">
                <div className="p-4 bg-gray-100 border-b font-bold text-gray-700 uppercase flex items-center">
                    <ShieldAlert className="w-5 h-5 mr-2" /> Competition
                </div>
                <div className="divide-y">
                    {result.competitors.map((comp, i) => (
                        <div key={i} className="p-4 hover:bg-blue-50 transition-colors group">
                            <div className="flex justify-between items-start mb-1">
                                <h5 className="font-bold text-decathlon-blue group-hover:underline">{comp.name}</h5>
                                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                                    comp.threatLevel === 'High' ? 'bg-red-100 text-red-600' :
                                    comp.threatLevel === 'Medium' ? 'bg-orange-100 text-orange-600' :
                                    'bg-green-100 text-green-600'
                                }`}>
                                    {comp.threatLevel} Threat
                                </span>
                            </div>
                            <p className="text-xs text-gray-500">{comp.description}</p>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Call to Action Box */}
            <div className="bg-decathlon-yellow rounded-md p-6 text-center shadow-card">
                <h4 className="font-bold text-decathlon-blue uppercase text-lg mb-2">Ready to Launch?</h4>
                <p className="text-sm text-gray-800 mb-4">Get a detailed PDF report sent to your email.</p>
                <button className="w-full bg-decathlon-blue text-white font-bold uppercase py-3 rounded-sm hover:bg-decathlon-dark transition-colors shadow-sm">
                    Export Report
                </button>
            </div>

        </div>
      </div>
    </div>
  );
};