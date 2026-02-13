import React from 'react';
import { AnalysisHistoryItem } from '../types';
import { Trash2, Eye, BarChart, TrendingUp, Users, Activity } from 'lucide-react';

interface Props {
  history: AnalysisHistoryItem[];
  onView: (item: AnalysisHistoryItem) => void;
  onDelete: (id: string) => void;
}

export const AdminDashboard: React.FC<Props> = ({ history, onView, onDelete }) => {
  const totalAnalyzed = history.length;
  const avgSuccess = totalAnalyzed > 0 
    ? Math.round(history.reduce((acc, curr) => acc + curr.result.successPercentage, 0) / totalAnalyzed) 
    : 0;
  
  const highPotentialCount = history.filter(h => h.result.successPercentage >= 80).length;

  return (
    <div className="max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between">
        <div>
          <h1 className="text-3xl md:text-5xl font-condensed font-bold text-decathlon-blue uppercase italic mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">Overview of platform activity and analysis requests.</p>
        </div>
        <div className="mt-4 md:mt-0">
          <button className="bg-decathlon-blue text-white px-6 py-2 rounded-sm font-bold uppercase shadow-md hover:bg-decathlon-dark transition-colors">
            Download Report
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-md shadow-card border-l-4 border-decathlon-blue flex items-center justify-between">
            <div>
               <div className="text-gray-500 text-xs font-bold uppercase mb-1">Total Startups</div>
               <div className="text-4xl font-bold text-decathlon-text">{totalAnalyzed}</div>
            </div>
            <div className="bg-blue-50 p-3 rounded-full text-decathlon-blue">
                <BarChart className="w-8 h-8" />
            </div>
        </div>
        
        <div className="bg-white p-6 rounded-md shadow-card border-l-4 border-decathlon-yellow flex items-center justify-between">
            <div>
               <div className="text-gray-500 text-xs font-bold uppercase mb-1">Avg. Success Rate</div>
               <div className="text-4xl font-bold text-decathlon-text">{avgSuccess}%</div>
            </div>
            <div className="bg-yellow-50 p-3 rounded-full text-yellow-600">
                <Activity className="w-8 h-8" />
            </div>
        </div>

        <div className="bg-white p-6 rounded-md shadow-card border-l-4 border-green-500 flex items-center justify-between">
            <div>
               <div className="text-gray-500 text-xs font-bold uppercase mb-1">High Potential</div>
               <div className="text-4xl font-bold text-decathlon-text">{highPotentialCount}</div>
            </div>
            <div className="bg-green-50 p-3 rounded-full text-green-600">
                <TrendingUp className="w-8 h-8" />
            </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-md shadow-card overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-xl uppercase text-decathlon-blue flex items-center">
                <Users className="w-5 h-5 mr-2" /> Recent Submissions
            </h3>
        </div>
        
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                    <tr>
                        <th scope="col" className="px-6 py-4">Startup Name</th>
                        <th scope="col" className="px-6 py-4">Industry</th>
                        <th scope="col" className="px-6 py-4">Date</th>
                        <th scope="col" className="px-6 py-4">Score</th>
                        <th scope="col" className="px-6 py-4">Status</th>
                        <th scope="col" className="px-6 py-4 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {history.length === 0 ? (
                        <tr>
                            <td colSpan={6} className="px-6 py-8 text-center text-gray-400 italic">
                                No analyses found. Run a simulation to populate this table.
                            </td>
                        </tr>
                    ) : (
                        history.map((item) => (
                            <tr key={item.id} className="bg-white border-b hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
                                    {item.input.name}
                                </td>
                                <td className="px-6 py-4">{item.input.industry}</td>
                                <td className="px-6 py-4">{new Date(item.timestamp).toLocaleDateString()}</td>
                                <td className="px-6 py-4 font-bold">
                                    <span className={item.result.successPercentage >= 80 ? 'text-green-600' : item.result.successPercentage >= 50 ? 'text-yellow-600' : 'text-red-600'}>
                                        {item.result.successPercentage}%
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                     <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                                        item.result.successPercentage >= 80 ? 'bg-green-100 text-green-700' : 
                                        item.result.successPercentage >= 50 ? 'bg-yellow-100 text-yellow-700' : 
                                        'bg-red-100 text-red-700'
                                     }`}>
                                        {item.result.successPercentage >= 80 ? 'Invest' : item.result.successPercentage >= 50 ? 'Consider' : 'Reject'}
                                     </span>
                                </td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <button 
                                        onClick={() => onView(item)}
                                        className="text-decathlon-blue hover:text-decathlon-dark p-1" 
                                        title="View Analysis"
                                    >
                                        <Eye className="w-5 h-5" />
                                    </button>
                                    <button 
                                        onClick={() => onDelete(item.id)}
                                        className="text-red-500 hover:text-red-700 p-1"
                                        title="Delete"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
        <div className="p-4 bg-gray-50 text-xs text-gray-500 text-center">
            Showing last {history.length} records. Data is stored locally for this session.
        </div>
      </div>
    </div>
  );
};