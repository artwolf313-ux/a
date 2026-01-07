
import React from 'react';
import { Channel, Recording, StreamStatus } from '../types';
import { 
  Play, 
  Monitor, 
  Circle, 
  Clock, 
  ExternalLink,
  Loader2,
  Lock
} from 'lucide-react';

interface DashboardProps {
  channels: Channel[];
  recordings: Recording[];
}

const Dashboard: React.FC<DashboardProps> = ({ channels, recordings }) => {
  const activeRecordings = recordings.filter(r => r.status === 'active');
  const liveCount = channels.filter(c => c.status === StreamStatus.LIVE || c.status === StreamStatus.RECORDING).length;

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass p-6 rounded-2xl">
          <p className="text-slate-400 text-sm font-medium mb-1">Live Now</p>
          <div className="flex items-end gap-3">
            <h3 className="text-4xl font-bold">{liveCount}</h3>
            <span className="text-green-400 text-sm mb-1 flex items-center gap-1 font-semibold">
              <Circle size={10} fill="currentColor" className="animate-pulse" /> Scanning
            </span>
          </div>
        </div>
        <div className="glass p-6 rounded-2xl">
          <p className="text-slate-400 text-sm font-medium mb-1">Active Recordings</p>
          <div className="flex items-end gap-3">
            <h3 className="text-4xl font-bold">{activeRecordings.length}</h3>
            <span className="text-red-400 text-sm mb-1 font-semibold">In Progress</span>
          </div>
        </div>
        <div className="glass p-6 rounded-2xl">
          <p className="text-slate-400 text-sm font-medium mb-1">Success Rate</p>
          <div className="flex items-end gap-3">
            <h3 className="text-4xl font-bold">99.8%</h3>
            <span className="text-slate-400 text-sm mb-1">Past 30 days</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Monitor Section */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Monitor size={20} className="text-red-500" /> 
            Active Monitor Queue
          </h3>
          <div className="space-y-3">
            {channels.map(channel => (
              <div key={channel.id} className="glass p-4 rounded-xl flex items-center justify-between hover:border-slate-600 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img src={channel.thumbnail} alt={channel.name} className="w-12 h-12 rounded-full border-2 border-slate-700" />
                    {channel.status === StreamStatus.RECORDING && (
                      <div className="absolute -bottom-1 -right-1 bg-red-500 p-1 rounded-full border-2 border-slate-900">
                        <Loader2 size={10} className="text-white animate-spin" />
                      </div>
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold flex items-center gap-2">
                      {channel.name}
                      {channel.isMembershipOnly && (
                        <span className="bg-yellow-500/10 text-yellow-500 text-[10px] uppercase px-1.5 py-0.5 rounded border border-yellow-500/20 flex items-center gap-1">
                          <Lock size={10} /> Member
                        </span>
                      )}
                    </h4>
                    <p className="text-xs text-slate-500 font-mono">{channel.id}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <span className={`text-xs font-bold uppercase tracking-wider px-2 py-1 rounded ${
                      channel.status === StreamStatus.RECORDING ? 'bg-red-500/20 text-red-500' : 
                      channel.status === StreamStatus.MONITORING ? 'bg-blue-500/20 text-blue-500' : 'bg-slate-800 text-slate-500'
                    }`}>
                      {channel.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Recording Stream Section */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Play size={20} className="text-green-500" /> 
            Incoming Streams
          </h3>
          {activeRecordings.length > 0 ? (
            <div className="space-y-4">
              {activeRecordings.map(rec => (
                <div key={rec.id} className="relative group">
                  <div className="aspect-video bg-slate-900 rounded-2xl overflow-hidden border border-slate-700">
                    <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                      <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm flex items-center gap-1 uppercase tracking-tighter">
                        <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div> REC
                      </span>
                      <span className="bg-black/60 backdrop-blur-md text-white text-[10px] px-2 py-0.5 rounded-sm font-mono">
                        {rec.duration}
                      </span>
                    </div>
                    <img 
                      src={`https://picsum.photos/seed/${rec.id}/800/450`} 
                      className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity" 
                      alt="Recording preview"
                    />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="bg-white/10 hover:bg-white/20 backdrop-blur-xl p-4 rounded-full border border-white/20 transition-transform hover:scale-110">
                        <ExternalLink className="text-white" size={24} />
                      </button>
                    </div>
                  </div>
                  <div className="mt-2 flex justify-between items-start">
                    <div>
                      <h4 className="font-semibold text-slate-200">{rec.channelName}</h4>
                      <p className="text-xs text-slate-500">Started at: {new Date(rec.startTime).toLocaleTimeString()}</p>
                    </div>
                    <span className="text-xs font-mono text-slate-400 bg-slate-800 px-2 py-1 rounded">{rec.fileSize}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-48 border-2 border-dashed border-slate-800 rounded-2xl flex flex-col items-center justify-center text-slate-600">
              <Clock size={32} className="mb-2 opacity-20" />
              <p className="text-sm">No active recordings in progress</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
