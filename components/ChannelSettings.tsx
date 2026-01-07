
import React, { useState } from 'react';
import { Channel, StreamStatus } from '../types';
import { Plus, Trash2, Search, ExternalLink, ShieldCheck, AlertCircle } from 'lucide-react';

interface ChannelSettingsProps {
  channels: Channel[];
  setChannels: React.Dispatch<React.SetStateAction<Channel[]>>;
}

const ChannelSettings: React.FC<ChannelSettingsProps> = ({ channels, setChannels }) => {
  const [newChannelId, setNewChannelId] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleAddChannel = () => {
    if (!newChannelId.trim()) return;
    
    setIsAdding(true);
    // Simulate API delay
    setTimeout(() => {
      const newChannel: Channel = {
        id: newChannelId,
        name: `User_${newChannelId.substring(0, 5)}`,
        thumbnail: `https://picsum.photos/seed/${newChannelId}/100/100`,
        status: StreamStatus.MONITORING,
        isMembershipOnly: false
      };
      setChannels([...channels, newChannel]);
      setNewChannelId('');
      setIsAdding(false);
    }, 1000);
  };

  const removeChannel = (id: string) => {
    setChannels(channels.filter(c => c.id !== id));
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="glass p-8 rounded-2xl">
        <h3 className="text-lg font-semibold mb-6">Add New Target Channel</h3>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
            <input 
              type="text" 
              placeholder="Paste YouTube Channel ID or URL (e.g., UC...)"
              className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-red-500/50 transition-all text-slate-200"
              value={newChannelId}
              onChange={(e) => setNewChannelId(e.target.value)}
            />
          </div>
          <button 
            onClick={handleAddChannel}
            disabled={isAdding}
            className="bg-red-600 hover:bg-red-500 disabled:bg-slate-800 text-white px-8 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
          >
            {isAdding ? <><span className="animate-spin w-4 h-4 border-2 border-white/20 border-t-white rounded-full"></span> Searching...</> : <><Plus size={20} /> Add Channel</>}
          </button>
        </div>
        <p className="text-xs text-slate-500 mt-4 flex items-center gap-1.5">
          <AlertCircle size={14} /> Tip: Use the full Channel ID (starting with UC) for the most reliable monitoring.
        </p>
      </div>

      <div className="glass rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-700 bg-slate-800/30">
          <h3 className="font-semibold">Monitored Channels ({channels.length})</h3>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-900/50 text-xs text-slate-400 uppercase">
            <tr>
              <th className="px-6 py-4">Channel</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Auto-Record</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {channels.map(channel => (
              <tr key={channel.id} className="hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={channel.thumbnail} className="w-10 h-10 rounded-full bg-slate-800" alt="" />
                    <div>
                      <p className="font-medium text-slate-200">{channel.name}</p>
                      <p className="text-xs text-slate-500 font-mono truncate w-32">{channel.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                    channel.status === StreamStatus.MONITORING ? 'text-blue-400 border border-blue-400/20 bg-blue-400/5' : 'text-slate-500 bg-slate-800'
                  }`}>
                    {channel.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-red-600 focus:ring-red-500" />
                    <span className="text-sm text-slate-400">Enabled</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button className="p-2 text-slate-400 hover:text-white transition-colors">
                    <ExternalLink size={18} />
                  </button>
                  <button 
                    onClick={() => removeChannel(channel.id)}
                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ChannelSettings;
