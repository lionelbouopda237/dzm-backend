import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, CreditCard, Package, Download, Mail, Calendar, Check } from 'lucide-react';
import * as XLSX from 'xlsx';
import { MOCK_INVOICES, MOCK_PAYMENTS, MOCK_PRODUCTS } from '@/lib/data';

const ExportPage = () => {
  const [downloading, setDownloading] = useState<string | null>(null);
  const [emailSent, setEmailSent] = useState(false);
  const [email, setEmail] = useState('');

  const doExport = (id: string, sheets: { name: string; data: unknown[] }[], filename: string) => {
    setDownloading(id);
    setTimeout(() => {
      const wb = XLSX.utils.book_new();
      sheets.forEach((s) => {
        const ws = XLSX.utils.json_to_sheet(s.data as object[]);
        XLSX.utils.book_append_sheet(wb, ws, s.name);
      });
      XLSX.writeFile(wb, filename);
      setDownloading(null);
    }, 1000);
  };

  const cards = [
    {
      id: 'invoices', icon: <FileText size={28} />, title: 'Factures Excel', desc: `${MOCK_INVOICES.length} factures disponibles`, ext: '.xlsx', color: '#1a3fcc',
      action: () => doExport('invoices', [{ name: 'Factures', data: MOCK_INVOICES }], 'factures_mars_2026.xlsx'),
    },
    {
      id: 'payments', icon: <CreditCard size={28} />, title: 'Paiements Excel', desc: `${MOCK_PAYMENTS.length} paiements disponibles`, ext: '.xlsx', color: '#d4600a',
      action: () => doExport('payments', [{ name: 'Paiements', data: MOCK_PAYMENTS }], 'paiements_mars_2026.xlsx'),
    },
    {
      id: 'products', icon: <Package size={28} />, title: 'Produits Excel', desc: `${MOCK_PRODUCTS.length} produits disponibles`, ext: '.xlsx', color: '#10b981',
      action: () => doExport('products', [{ name: 'Produits', data: MOCK_PRODUCTS }], 'produits_mars_2026.xlsx'),
    },
    {
      id: 'all', icon: <Download size={28} />, title: 'Export complet', desc: '3 tables — tout en un', ext: '.xlsx', color: '#8b5cf6',
      action: () => doExport('all', [
        { name: 'Factures', data: MOCK_INVOICES },
        { name: 'Paiements', data: MOCK_PAYMENTS },
        { name: 'Produits', data: MOCK_PRODUCTS },
      ], 'export_complet_mars_2026.xlsx'),
    },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h2 className="text-2xl font-display">📤 Export des Données</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((c) => (
          <div key={c.id} className="dzm-card p-6 flex flex-col items-center text-center hover:bg-white/5 transition-all" style={{ borderTop: `4px solid ${c.color}` }}>
            <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: `${c.color}20` }}>
              {c.icon}
            </div>
            <h3 className="font-display font-bold text-lg mb-1">{c.title}</h3>
            <p className="text-xs opacity-60 mb-1">{c.desc}</p>
            <span className="text-[10px] opacity-30 mb-4">{c.ext}</span>
            <button
              onClick={c.action}
              disabled={downloading === c.id}
              className="dzm-btn-primary w-full flex items-center justify-center gap-2"
            >
              {downloading === c.id ? (
                <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <><Download size={16} /> Télécharger</>
              )}
            </button>
          </div>
        ))}

        {/* Email */}
        <div className="dzm-card p-6 flex flex-col items-center text-center" style={{ borderTop: '4px solid #f59e0b' }}>
          <div className="w-14 h-14 rounded-full bg-yellow-500/20 flex items-center justify-center mb-4">
            <Mail size={28} />
          </div>
          <h3 className="font-display font-bold text-lg mb-1">Envoyer par email</h3>
          <p className="text-xs opacity-60 mb-4">Recevez le rapport complet</p>
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="votre@email.com" className="dzm-input mb-3 text-center text-sm" />
          <button
            onClick={() => { setEmailSent(true); setTimeout(() => setEmailSent(false), 3000); }}
            className="dzm-btn-primary w-full flex items-center justify-center gap-2"
          >
            {emailSent ? <><Check size={16} /> Envoyé !</> : <><Mail size={16} /> Envoyer</>}
          </button>
        </div>

        {/* Monthly report */}
        <div className="dzm-card p-6 flex flex-col items-center text-center" style={{ borderTop: '4px solid #ec4899' }}>
          <div className="w-14 h-14 rounded-full bg-pink-500/20 flex items-center justify-center mb-4">
            <Calendar size={28} />
          </div>
          <h3 className="font-display font-bold text-lg mb-1">Rapport mensuel</h3>
          <p className="text-xs opacity-60 mb-1">Mars 2026</p>
          <p className="text-[10px] opacity-30 mb-4">Synthèse complète du mois</p>
          <button
            onClick={() => doExport('monthly', [
              { name: 'Factures', data: MOCK_INVOICES },
              { name: 'Paiements', data: MOCK_PAYMENTS },
              { name: 'Produits', data: MOCK_PRODUCTS },
            ], 'rapport_mensuel_mars_2026.xlsx')}
            disabled={downloading === 'monthly'}
            className="dzm-btn-primary w-full flex items-center justify-center gap-2"
          >
            {downloading === 'monthly' ? (
              <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <><Download size={16} /> Télécharger</>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ExportPage;
