import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, CheckCircle2, Clock, AlertTriangle, Upload, Search, Lock, X, Plus } from 'lucide-react';
import { MOCK_PAYMENTS, formatFCFA, Payment } from '@/lib/data';
import StatusBadge from '@/components/StatusBadge';

const PaymentsPage = () => {
  const [payments] = useState<Payment[]>(MOCK_PAYMENTS);
  const [searchTerm, setSearchTerm] = useState('');
  const [isManualOpen, setIsManualOpen] = useState(false);
  const [isAuthed, setIsAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [pwError, setPwError] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const stats = {
    total: payments.length,
    rapproches: payments.filter((p) => p.status === 'payé').length,
    attente: payments.filter((p) => p.status === 'en attente').length,
    anomalies: 0,
  };

  const totalMontant = payments.reduce((s, p) => s + p.amount, 0);

  const filtered = useMemo(() => {
    return payments.filter((p) =>
      p.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.invoice.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [payments, searchTerm]);

  const handlePasswordSubmit = () => {
    if (password === 'DZM2026') {
      setIsAuthed(true);
      setPwError('');
    } else {
      setPwError('Mot de passe incorrect');
    }
  };

  const handleUploadCapture = () => {
    setIsUploading(true);
    setTimeout(() => setIsUploading(false), 2000);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total', val: formatFCFA(totalMontant), icon: <CreditCard size={18} />, color: '#1a3fcc' },
          { label: 'Rapprochés', val: stats.rapproches, icon: <CheckCircle2 size={18} />, color: '#10b981' },
          { label: 'En attente', val: stats.attente, icon: <Clock size={18} />, color: '#f59e0b' },
          { label: 'Anomalies', val: stats.anomalies, icon: <AlertTriangle size={18} />, color: '#ef4444' },
        ].map((s, i) => (
          <div key={i} className="dzm-card p-4" style={{ borderTop: `3px solid ${s.color}` }}>
            <div className="flex items-center gap-2 mb-1 opacity-60 text-xs uppercase">{s.icon}{s.label}</div>
            <div className="text-xl font-bold font-display">{s.val}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-display">Paiements</h2>
        <button onClick={() => { setIsManualOpen(true); setIsAuthed(false); setPassword(''); setPwError(''); }} className="dzm-btn-primary flex items-center gap-2">
          <Lock size={16} /> Paiement Manuel Sécurisé
        </button>
      </div>

      {/* Upload capture Mobile Money */}
      <div onClick={handleUploadCapture} className="dzm-card p-6 border-dashed border-2 border-dzm-orange/30 bg-dzm-orange/5 flex flex-col items-center cursor-pointer hover:bg-dzm-orange/10 transition-all">
        {isUploading ? (
          <div className="animate-spin w-10 h-10 border-2 border-dzm-orange border-t-transparent rounded-full mb-3" />
        ) : (
          <Upload size={32} className="text-dzm-orange mb-3" />
        )}
        <h4 className="font-bold">Upload Capture Mobile Money</h4>
        <p className="text-xs opacity-60 mt-1">Orange Money • Wave • MTN MoMo • Moov Money</p>
        <p className="text-xs opacity-40 mt-1">Extraction automatique : transaction_id, montant, bénéficiaire, date</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" />
        <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Rechercher un paiement..." className="dzm-input pl-10" />
      </div>

      {/* Table */}
      <div className="dzm-card overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-dzm-border bg-white/5">
              {['Transaction ID', 'Facture liée', 'Structure', 'Montant', 'Opérateur', 'Bénéficiaire', 'Date', 'Statut'].map((h) => (
                <th key={h} className="p-3 text-[10px] font-bold uppercase opacity-40 whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id} className="border-b border-white/[0.03] hover:bg-white/5 transition-colors">
                <td className="p-3 font-mono text-xs">{p.id}</td>
                <td className="p-3 text-dzm-blue text-sm">{p.invoice}</td>
                <td className="p-3"><span className={p.structure === 'DZM A' ? 'dzm-badge-blue' : 'dzm-badge-orange'}>{p.structure}</span></td>
                <td className="p-3 font-bold text-sm">{formatFCFA(p.amount)}</td>
                <td className="p-3 text-sm">{p.method}</td>
                <td className="p-3 text-sm">{p.client}</td>
                <td className="p-3 text-sm opacity-60">{p.date}</td>
                <td className="p-3"><StatusBadge status={p.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Manual Payment Modal */}
      <AnimatePresence>
        {isManualOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-dzm-card border border-dzm-border rounded-2xl w-full max-w-md overflow-hidden"
            >
              <div className="p-6 border-b border-dzm-border flex justify-between items-center">
                <h3 className="text-xl font-display flex items-center gap-2"><Lock size={18} /> Paiement Manuel Sécurisé</h3>
                <button onClick={() => setIsManualOpen(false)}><X /></button>
              </div>
              <div className="p-6">
                {!isAuthed ? (
                  <div className="space-y-4">
                    <p className="text-sm opacity-60">Entrez le mot de passe pour accéder au formulaire de paiement manuel.</p>
                    <input
                      type="password"
                      className="dzm-input"
                      placeholder="Mot de passe"
                      value={password}
                      onChange={(e) => { setPassword(e.target.value); setPwError(''); }}
                      onKeyDown={(e) => e.key === 'Enter' && handlePasswordSubmit()}
                    />
                    {pwError && <p className="text-red-400 text-sm">{pwError}</p>}
                    <button onClick={handlePasswordSubmit} className="dzm-btn-primary w-full">Valider</button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-emerald-400 text-sm mb-4">
                      <CheckCircle2 size={16} /> Accès autorisé
                    </div>
                    {[
                      { label: 'Référence facture', placeholder: 'FA-2026-XXX' },
                      { label: 'Montant (FCFA)', placeholder: '0', type: 'number' },
                      { label: 'Transaction ID', placeholder: 'TXN-...' },
                      { label: 'Opérateur', placeholder: 'Orange Money / Wave / MTN MoMo' },
                      { label: 'Bénéficiaire', placeholder: 'Nom du bénéficiaire' },
                      { label: 'Date', type: 'date' },
                    ].map((f, i) => (
                      <div key={i} className="space-y-1">
                        <label className="text-[10px] uppercase font-bold opacity-40">{f.label}</label>
                        <input className="dzm-input" type={f.type || 'text'} placeholder={f.placeholder} />
                      </div>
                    ))}
                    <div className="space-y-1">
                      <label className="text-[10px] uppercase font-bold opacity-40">Structure</label>
                      <select className="dzm-input">
                        <option>DZM A</option>
                        <option>DZM B</option>
                      </select>
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button onClick={() => setIsManualOpen(false)} className="flex-1 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">Annuler</button>
                      <button className="flex-1 dzm-btn-primary">Enregistrer</button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default PaymentsPage;
