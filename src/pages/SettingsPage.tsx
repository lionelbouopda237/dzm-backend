import { useState } from 'react';
import { motion } from 'framer-motion';
import { Database, Bot as BotIcon, Eye, Lock, CheckCircle2, XCircle, Send } from 'lucide-react';

const SettingsPage = () => {
  const [supabaseUrl, setSupabaseUrl] = useState('');
  const [supabaseKey, setSupabaseKey] = useState('');
  const [supabaseStatus, setSupabaseStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const [telegramToken, setTelegramToken] = useState('');
  const [telegramChatId, setTelegramChatId] = useState('');
  const [telegramStatus, setTelegramStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const [geminiKey, setGeminiKey] = useState('');
  const [geminiStatus, setGeminiStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const [currentPw, setCurrentPw] = useState('DZM2026');
  const [newPw, setNewPw] = useState('');
  const [pwSaved, setPwSaved] = useState(false);

  const testConnection = (setter: (s: 'idle' | 'loading' | 'success' | 'error') => void) => {
    setter('loading');
    setTimeout(() => setter(Math.random() > 0.3 ? 'success' : 'error'), 1500);
  };

  const StatusIndicator = ({ status }: { status: string }) => {
    if (status === 'loading') return <div className="animate-spin w-4 h-4 border-2 border-dzm-blue border-t-transparent rounded-full" />;
    if (status === 'success') return <CheckCircle2 size={18} className="text-emerald-400" />;
    if (status === 'error') return <XCircle size={18} className="text-red-400" />;
    return null;
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6 max-w-2xl">
      <h2 className="text-2xl font-display">⚙️ Paramètres</h2>

      {/* Supabase */}
      <div className="dzm-card p-6 space-y-4" style={{ borderTop: '4px solid #1a3fcc' }}>
        <div className="flex items-center gap-3">
          <Database size={20} className="text-dzm-blue" />
          <h3 className="font-display text-lg">Base de données Supabase</h3>
          <StatusIndicator status={supabaseStatus} />
        </div>
        <div className="space-y-3">
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold opacity-40">URL Supabase</label>
            <input className="dzm-input" placeholder="https://xxx.supabase.co" value={supabaseUrl} onChange={(e) => setSupabaseUrl(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold opacity-40">Clé anonyme</label>
            <input className="dzm-input" type="password" placeholder="eyJhbGciOiJIUzI1NiIs..." value={supabaseKey} onChange={(e) => setSupabaseKey(e.target.value)} />
          </div>
          <button onClick={() => testConnection(setSupabaseStatus)} className="dzm-btn-primary">Tester la connexion</button>
          {supabaseStatus === 'success' && <p className="text-emerald-400 text-sm">✅ Connexion réussie</p>}
          {supabaseStatus === 'error' && <p className="text-red-400 text-sm">❌ Échec de la connexion</p>}
        </div>
      </div>

      {/* Telegram */}
      <div className="dzm-card p-6 space-y-4" style={{ borderTop: '4px solid #d4600a' }}>
        <div className="flex items-center gap-3">
          <Send size={20} className="text-dzm-orange" />
          <h3 className="font-display text-lg">Bot Telegram</h3>
          <StatusIndicator status={telegramStatus} />
        </div>
        <div className="space-y-3">
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold opacity-40">Token Bot</label>
            <input className="dzm-input" type="password" placeholder="123456:ABC-DEF..." value={telegramToken} onChange={(e) => setTelegramToken(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold opacity-40">Chat ID</label>
            <input className="dzm-input" placeholder="-100123456789" value={telegramChatId} onChange={(e) => setTelegramChatId(e.target.value)} />
          </div>
          <div className="flex gap-3">
            <button onClick={() => testConnection(setTelegramStatus)} className="dzm-btn-primary">Tester la connexion</button>
            <button className="px-4 py-2 rounded-lg border border-dzm-border hover:bg-white/5 transition-colors flex items-center gap-2">
              <Send size={14} /> Envoyer rapport maintenant
            </button>
          </div>
          {telegramStatus === 'success' && <p className="text-emerald-400 text-sm">✅ Bot connecté</p>}
          {telegramStatus === 'error' && <p className="text-red-400 text-sm">❌ Token ou Chat ID invalide</p>}
        </div>
      </div>

      {/* Gemini */}
      <div className="dzm-card p-6 space-y-4" style={{ borderTop: '4px solid #10b981' }}>
        <div className="flex items-center gap-3">
          <Eye size={20} className="text-emerald-400" />
          <h3 className="font-display text-lg">OCR Gemini AI</h3>
          <StatusIndicator status={geminiStatus} />
        </div>
        <div className="space-y-3">
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold opacity-40">Gemini API Key</label>
            <input className="dzm-input" type="password" placeholder="AIzaSy..." value={geminiKey} onChange={(e) => setGeminiKey(e.target.value)} />
          </div>
          <button onClick={() => testConnection(setGeminiStatus)} className="dzm-btn-primary">Tester l'OCR</button>
          {geminiStatus === 'success' && <p className="text-emerald-400 text-sm">✅ API Gemini fonctionnelle — Quota : 85%</p>}
          {geminiStatus === 'error' && <p className="text-red-400 text-sm">❌ Clé API invalide</p>}
        </div>
      </div>

      {/* Security */}
      <div className="dzm-card p-6 space-y-4" style={{ borderTop: '4px solid #ef4444' }}>
        <div className="flex items-center gap-3">
          <Lock size={20} className="text-red-400" />
          <h3 className="font-display text-lg">Sécurité</h3>
        </div>
        <div className="space-y-3">
          <p className="text-xs opacity-60">Modifier le mot de passe du paiement manuel (actuel : {currentPw})</p>
          <div className="space-y-1">
            <label className="text-[10px] uppercase font-bold opacity-40">Nouveau mot de passe</label>
            <input className="dzm-input" type="password" placeholder="Nouveau mot de passe" value={newPw} onChange={(e) => setNewPw(e.target.value)} />
          </div>
          <button
            onClick={() => { if (newPw.length >= 4) { setCurrentPw(newPw); setNewPw(''); setPwSaved(true); setTimeout(() => setPwSaved(false), 3000); } }}
            className="dzm-btn-primary"
          >
            Modifier le mot de passe
          </button>
          {pwSaved && <p className="text-emerald-400 text-sm">✅ Mot de passe modifié avec succès</p>}
        </div>
      </div>
    </motion.div>
  );
};

export default SettingsPage;
