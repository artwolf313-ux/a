
import React from 'react';
import { Recording } from '../types';
import { FileVideo, Download, Share2, MoreVertical, Search, Filter } from 'lucide-react';

interface RecordingHistoryProps {
  recordings: Recording[];
}

const RecordingHistory: React.FC<RecordingHistoryProps> = ({ recordings }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
          <input 
            type="text" 
            placeholder="Search by channel or date..."
            className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-red-500/50"
          />
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg text-sm text-slate-300 hover:bg-slate-700">
            <Filter size={16} /> Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg text-sm text-slate-300 hover:bg-slate-700">
            Recent First
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {recordings.map(rec => (
          <div key={rec.id} className="glass rounded-2xl overflow-hidden group hover:border-slate-500 transition-all">
            <div className="aspect-video relative bg-slate-900 overflow-hidden">
              <img src={`https://picsum.photos/seed/${rec.id}history/800/450`} alt="" className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                <span className="bg-black/60 backdrop-blur-md px-2 py-1 rounded text-xs font-mono">{rec.duration}</span>
                <div className="flex gap-2">
                  <button className="p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full border border-white/10 transition-colors">
                    <Download size={16} />
                  </button>
                  <button className="p-2 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full border border-white/10 transition-colors">
                    <Share2 size={16} />
                  </button>
                </div>
              </div>
            </div>
            <div className="p-5 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-slate-100 group-hover:text-red-400 transition-colors">{rec.channelName}</h4>
                  <p className="text-xs text-slate-500 mt-1">{new Date(rec.startTime).toLocaleDateString()} • {new Date(rec.startTime).toLocaleTimeString()}</p>
                </div>
                <button className="p-1 hover:bg-slate-800 rounded-lg text-slate-500">
                  <MoreVertical size={18} />
                </button>
              </div>
              <div className="flex items-center gap-3 pt-2">
                <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-900 px-2 py-1 rounded">
                  <FileVideo size={14} className="text-slate-500" />
                  H.264 MP4
                </div>
                <div className="text-xs text-slate-400 bg-slate-900 px-2 py-1 rounded">
                  {rec.fileSize}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Placeholder for empty state if needed */}
        <div className="border-2 border-dashed border-slate-800 rounded-2xl p-10 flex flex-col items-center justify-center text-slate-600 gap-4 group cursor-pointer hover:border-slate-700 transition-colors">
          <div className="p-4 bg-slate-900 rounded-full group-hover:bg-slate-800 transition-colors">
            <FileVideo size={32} className="opacity-50" />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-slate-500">Upload Recording</p>
            <p className="text-xs text-slate-600">Manual backup archive</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecordingHistory;
