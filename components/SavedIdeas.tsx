import React from 'react';
import { AnalysisHistoryItem } from '../types';
import { Eye, Trash2, Calendar, Zap, ArrowRight } from 'lucide-react';

interface Props {
  history: AnalysisHistoryItem[];
  onView: (item: AnalysisHistoryItem) => void;
  onDelete: (id: string) => void;
  onStartNew: () => void;
}

export const SavedIdeas: React.FC<Props> = ({ history, onView, onDelete, onStartNew }) => {
  return (
    <div className="max-w-7xl mx-auto animate-fade-in">
       {/* Header */}
       <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <h1 className="text-3xl md:text-5xl font-condensed font-bold text-decathlon-blue uppercase italic mb-2">
                My Saved Ideas
            </h1>
            <p className="text-gray-600">Your personal scouting report history.</p>
          </div>
          <div className="mt-4 md:mt-0">
             <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-xs font-bold uppercase">
                {history.length} {history.length === 1 ? 'Idea' : 'Ideas'} Saved
             </span>
          </div>
       </div>

       {history.length === 0 ? (
           <div className="text-center py-24 bg-white rounded-md shadow-card flex flex-col items-center">
               <div className="bg-gray-100 p-6 rounded-full mb-6">
                   <Zap className="w-12 h-12 text-gray-400" />
               </div>
               <h3 className="text-xl font-bold text-gray-700 uppercase mb-2">No Ideas Analyzed Yet</h3>
               <p className="text-gray-500 text-lg mb-8 max-w-md">
                   Your locker room is empty. Start analyzing startups to build your portfolio.
               </p>
               <button 
                  onClick={onStartNew}
                  className="bg-decathlon-blue text-white px-8 py-3 rounded-sm font-bold uppercase hover:bg-decathlon-dark transition-colors shadow-lg flex items-center"
               >
                  Analyze New Idea <ArrowRight className="ml-2 w-5 h-5" />
               </button>
           </div>
       ) : (
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {history.map(item => (
                   <div key={item.id} className="bg-white rounded-md shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all p-6 flex flex-col justify-between border-t-4 border-decathlon-blue group">
                       <div>
                           <div className="flex justify-between items-start mb-4">
                               <div>
                                   <h3 className="font-bold text-xl uppercase text-decathlon-text group-hover:text-decathlon-blue transition-colors line-clamp-1" title={item.input.name}>
                                       {item.input.name}
                                   </h3>
                                   <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">{item.input.industry}</span>
                               </div>
                               <div className={`text-xl font-bold px-2 py-1 rounded-sm ${
                                   item.result.successPercentage >= 80 ? 'bg-green-100 text-green-700' : 
                                   item.result.successPercentage >= 50 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                               }`}>
                                   {item.result.successPercentage}%
                               </div>
                           </div>
                           
                           <div className="min-h-[4.5rem]">
                               <p className="text-sm text-gray-600 italic line-clamp-3">
                                   "{item.result.tagline}"
                               </p>
                           </div>
                           
                           <div className="flex items-center text-xs text-gray-400 mt-4 mb-6 pt-4 border-t border-gray-100">
                               <Calendar className="w-3 h-3 mr-1" />
                               {new Date(item.timestamp).toLocaleDateString()} at {new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                           </div>
                       </div>
                       
                       <div className="flex space-x-2">
                           <button 
                                onClick={() => onView(item)}
                                className="flex-1 bg-decathlon-blue text-white py-2 rounded-sm font-bold uppercase text-sm hover:bg-decathlon-dark transition-colors flex items-center justify-center shadow-sm"
                           >
                               <Eye className="w-4 h-4 mr-2" /> View Report
                           </button>
                           <button 
                                onClick={() => onDelete(item.id)}
                                className="bg-gray-50 text-gray-400 py-2 px-3 rounded-sm hover:bg-red-50 hover:text-red-500 transition-colors border border-gray-100"
                                title="Delete Analysis"
                           >
                               <Trash2 className="w-4 h-4" />
                           </button>
                       </div>
                   </div>
               ))}
           </div>
       )}
    </div>
  );
};