
import React from 'react';
import { ShieldCheck, Key, Info, HelpCircle, Save, AlertTriangle } from 'lucide-react';

interface CookieManagerProps {
  cookies: string;
  setCookies: (c: string) => void;
}

const CookieManager: React.FC<CookieManagerProps> = ({ cookies, setCookies }) => {
  return (
    <div className="max-w-4xl space-y-8">
      <div className="bg-amber-500/10 border border-amber-500/20 p-6 rounded-2xl flex gap-4">
        <AlertTriangle className="text-amber-500 shrink-0" size={24} />
        <div>
          <h4 className="text-amber-500 font-bold mb-1">Critical Security Note</h4>
          <p className="text-sm text-slate-400">
            Cookies are required only for recording <strong>Membership-only</strong> live streams. 
            Keep this data private as it contains your YouTube login session. These are stored locally and encrypted in memory.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass p-8 rounded-2xl space-y-6">
          <div className="flex items-center gap-3">
            <Key className="text-red-500" size={24} />
            <h3 className="text-lg font-semibold">Session Cookies</h3>
          </div>
          <p className="text-sm text-slate-400">
            Paste your exported cookies in Netscape format or JSON format from browser extensions like "Get cookies.txt".
          </p>
          <textarea 
            className="w-full h-64 bg-slate-900 border border-slate-700 rounded-xl p-4 font-mono text-xs text-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500/50"
            placeholder="# Netscape HTTP Cookie File..."
            value={cookies}
            onChange={(e) => setCookies(e.target.value)}
          ></textarea>
          <button className="w-full bg-slate-100 hover:bg-white text-slate-950 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2">
            <Save size={18} /> Update Auth Database
          </button>
        </div>

        <div className="space-y-6">
          <div className="glass p-6 rounded-2xl">
            <h4 className="font-semibold flex items-center gap-2 mb-4">
              <HelpCircle size={18} className="text-slate-400" />
              How to obtain cookies?
            </h4>
            <ol className="text-sm text-slate-400 space-y-3 list-decimal list-inside px-2">
              <li>Log in to YouTube with the account that has the memberships.</li>
              <li>Install a "Cookie Editor" or "Get cookies.txt" browser extension.</li>
              <li>Go to <span className="text-slate-200">youtube.com</span>.</li>
              <li>Open the extension and click <span className="text-slate-200">Export as HTTP/Netscape</span>.</li>
              <li>Paste the result in the box on the left.</li>
            </ol>
          </div>

          <div className="glass p-6 rounded-2xl">
            <h4 className="font-semibold flex items-center gap-2 mb-4">
              <ShieldCheck size={18} className="text-green-500" />
              Active Auth Status
            </h4>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm p-3 bg-slate-900 rounded-lg">
                <span className="text-slate-500">Membership Validated</span>
                <span className="text-green-400 font-bold">READY</span>
              </div>
              <div className="flex justify-between items-center text-sm p-3 bg-slate-900 rounded-lg">
                <span className="text-slate-500">Last Update</span>
                <span className="text-slate-400 italic">Never</span>
              </div>
              <div className="flex justify-between items-center text-sm p-3 bg-slate-900 rounded-lg">
                <span className="text-slate-500">Session Expiry</span>
                <span className="text-slate-400">N/A</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieManager;
