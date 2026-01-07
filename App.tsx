
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { 
  Activity, 
  Settings, 
  History as HistoryIcon, 
  Plus, 
  ShieldCheck, 
  Bell, 
  PlayCircle,
  StopCircle,
  Database,
  Search,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import Dashboard from './components/Dashboard';
import ChannelSettings from './components/ChannelSettings';
import RecordingHistory from './components/RecordingHistory';
import CookieManager from './components/CookieManager';
import { Channel, Recording, StreamStatus } from './types';

const App: React.FC = () => {
  const [channels, setChannels] = useState<Channel[]>([
    {
      id: 'UC_x5XG1OV2P6uYZ5FSM9Taw',
      name: 'Professional Streamer X',
      thumbnail: 'https://picsum.photos/seed/stream1/100/100',
      status: StreamStatus.MONITORING,
      isMembershipOnly: true
    },
    {
      id: 'UC-lHJZR3Gqxm24_Vd_AJ5Yw',
      name: 'Tech News Daily',
      thumbnail: 'https://picsum.photos/seed/stream2/100/100',
      status: StreamStatus.RECORDING,
      isMembershipOnly: false
    }
  ]);

  const [recordings, setRecordings] = useState<Recording[]>([
    {
      id: 'rec_1',
      channelId: 'UC-lHJZR3Gqxm24_Vd_AJ5Yw',
      channelName: 'Tech News Daily',
      startTime: new Date().toISOString(),
      duration: '01:24:05',
      fileSize: '2.4 GB',
      status: 'active'
    }
  ]);

  const [cookies, setCookies] = useState<string>('');
  const [isAutoRecording, setIsAutoRecording] = useState(true);

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full md:w-64 glass border-r border-slate-700 p-6 flex flex-col">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="bg-red-500 p-2 rounded-lg shadow-lg shadow-red-500/20">
              <Activity className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">StreamGuard <span className="text-red-500">AI</span></h1>
          </div>

          <nav className="flex-1 space-y-2">
            <Link to="/" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-colors group">
              <PlayCircle className="text-slate-400 group-hover:text-red-400" size={20} />
              <span className="font-medium">Live Dashboard</span>
            </Link>
            <Link to="/channels" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-colors group">
              <Plus className="text-slate-400 group-hover:text-red-400" size={20} />
              <span className="font-medium">Channels</span>
            </Link>
            <Link to="/history" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-colors group">
              <HistoryIcon className="text-slate-400 group-hover:text-red-400" size={20} />
              <span className="font-medium">Recordings</span>
            </Link>
            <Link to="/cookies" className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-800 transition-colors group">
              <ShieldCheck className="text-slate-400 group-hover:text-red-400" size={20} />
              <span className="font-medium">Membership Auth</span>
            </Link>
          </nav>

          <div className="mt-auto pt-6 border-t border-slate-700/50">
            <div className="flex items-center justify-between px-4 py-2 bg-slate-900/50 rounded-lg">
              <div className="flex flex-col">
                <span className="text-xs text-slate-500 uppercase font-semibold">Auto-Record</span>
                <span className={`text-sm ${isAutoRecording ? 'text-green-400' : 'text-slate-400'}`}>
                  {isAutoRecording ? 'Enabled' : 'Disabled'}
                </span>
              </div>
              <button 
                onClick={() => setIsAutoRecording(!isAutoRecording)}
                className={`w-10 h-6 rounded-full transition-colors relative ${isAutoRecording ? 'bg-red-500' : 'bg-slate-700'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${isAutoRecording ? 'left-5' : 'left-1'}`} />
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-slate-950 p-6 md:p-10">
          <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold">Monitor Overview</h2>
              <p className="text-slate-400">System is currently tracking {channels.length} channels</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500 to-orange-500 rounded-lg blur opacity-30 group-hover:opacity-100 transition duration-1000"></div>
                <div className="relative flex items-center gap-2 bg-slate-900 px-4 py-2 rounded-lg border border-slate-700">
                  <Database size={16} className="text-red-500" />
                  <span className="text-sm font-medium">Storage: 45.2 GB Free</span>
                </div>
              </div>
              <button className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-800"></span>
              </button>
            </div>
          </header>

          <Routes>
            <Route path="/" element={<Dashboard channels={channels} recordings={recordings} />} />
            <Route path="/channels" element={<ChannelSettings channels={channels} setChannels={setChannels} />} />
            <Route path="/history" element={<RecordingHistory recordings={recordings} />} />
            <Route path="/cookies" element={<CookieManager cookies={cookies} setCookies={setCookies} />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
