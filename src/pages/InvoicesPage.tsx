import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Upload, Search, X, Eye, FileText, CheckCircle2, Clock, AlertTriangle, Trash2 } from 'lucide-react';
import { MOCK_INVOICES, formatFCFA, Invoice, ProductLine } from '@/lib/data';
import StatusBadge from '@/components/StatusBadge';

const InvoicesPage = () => {
  const [invoices] = useState<Invoice[]>(MOCK_INVOICES);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [detailInvoice, setDetailInvoice] = useState<Invoice | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStructure, setFilterStructure] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isUploading, setIsUploading] = useState(false);

  // New invoice form state
  const [newClient, setNewClient] = useState('');
  const [newStructure, setNewStructure] = useState<'DZM A' | 'DZM B'>('DZM A');
  const [newDate, setNewDate] = useState('');
  const [newRistourne, setNewRistourne] = useState(0);
  const [newCasiers, setNewCasiers] = useState(0);
  const [newRetours, setNewRetours] = useState(0);
  const [productLines, setProductLines] = useState<ProductLine[]>([
    { produit: '', quantite: 0, prixUnitaire: 0, total: 0 },
  ]);

  const filtered = useMemo(() => {
    return invoices.filter((inv) => {
      const matchSearch = inv.client.toLowerCase().includes(searchTerm.toLowerCase()) || inv.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchStructure = filterStructure === 'all' || inv.structure === filterStructure;
      const matchStatus = filterStatus === 'all' || inv.statut === filterStatus;
      return matchSearch && matchStructure && matchStatus;
    });
  }, [invoices, searchTerm, filterStructure, filterStatus]);

  const stats = {
    total: invoices.length,
    payees: invoices.filter((i) => i.statut === 'payé').length,
    attente: invoices.filter((i) => i.statut === 'en attente').length,
    anomalies: invoices.filter((i) => i.statut === 'anomalie').length,
  };

  const totalHT = useMemo(() => productLines.reduce((s, l) => s + l.total, 0), [productLines]);
  const tvaCalc = Math.round(totalHT * 0.15);
  const ttcCalc = totalHT + tvaCalc - newRistourne;

  const updateProductLine = (idx: number, field: keyof ProductLine, value: string | number) => {
    setProductLines((prev) => {
      const next = [...prev];
      const line = { ...next[idx], [field]: value };
      line.total = line.quantite * line.prixUnitaire;
      next[idx] = line;
      return next;
    });
  };

  const handleUpload = () => {
    setIsUploading(true);
    setTimeout(() => setIsUploading(false), 2500);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total', val: stats.total, icon: <FileText size={18} />, color: '#1a3fcc' },
          { label: 'Payées', val: stats.payees, icon: <CheckCircle2 size={18} />, color: '#10b981' },
          { label: 'En attente', val: stats.attente, icon: <Clock size={18} />, color: '#f59e0b' },
          { label: 'Anomalies', val: stats.anomalies, icon: <AlertTriangle size={18} />, color: '#ef4444' },
        ].map((s, i) => (
          <div key={i} className="dzm-card p-4" style={{ borderTop: `3px solid ${s.color}` }}>
            <div className="flex items-center gap-2 mb-1 opacity-60 text-xs uppercase">{s.icon}{s.label}</div>
            <div className="text-2xl font-bold font-display">{s.val}</div>
          </div>
        ))}
      </div>

      {/* Header + button */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-display">Gestion des Factures</h2>
        <button onClick={() => setIsNewModalOpen(true)} className="dzm-btn-primary flex items-center gap-2">
          <Plus size={18} /> Nouvelle Facture
        </button>
      </div>

      {/* Upload */}
      <div
        onClick={handleUpload}
        className="dzm-card p-8 border-dashed border-2 border-dzm-blue/30 bg-dzm-blue/5 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-dzm-blue/10 transition-all"
      >
        {isUploading ? (
          <div className="animate-spin w-10 h-10 border-2 border-dzm-blue border-t-transparent rounded-full mb-4" />
        ) : (
          <div className="w-16 h-16 bg-dzm-blue/20 rounded-full flex items-center justify-center mb-4">
            <Upload className="text-dzm-blue" />
          </div>
        )}
        <h4 className="font-bold text-lg">Extraction OCR Gemini Vision</h4>
        <p className="text-sm opacity-60 max-w-xs mx-auto">Glissez une facture ou capture Mobile Money pour analyse automatique</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 opacity-40" />
          <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Rechercher..." className="dzm-input pl-10" />
        </div>
        <select value={filterStructure} onChange={(e) => setFilterStructure(e.target.value)} className="dzm-input w-auto">
          <option value="all">Toutes structures</option>
          <option value="DZM A">DZM A</option>
          <option value="DZM B">DZM B</option>
        </select>
        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="dzm-input w-auto">
          <option value="all">Tous statuts</option>
          <option value="payé">Payé</option>
          <option value="en attente">En attente</option>
          <option value="anomalie">Anomalie</option>
        </select>
      </div>

      {/* Table */}
      <div className="dzm-card overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-dzm-border bg-white/5">
              {['N° Facture', 'Client', 'Structure', 'Total HT', 'TVA', 'Ristourne', 'Total TTC', 'Casiers', 'Retours', 'Date', 'Statut', ''].map((h) => (
                <th key={h} className="p-3 text-[10px] font-bold uppercase opacity-40 whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((inv) => (
              <tr key={inv.id} className="border-b border-white/[0.03] hover:bg-white/5 transition-colors">
                <td className="p-3 font-mono text-dzm-blue text-sm">{inv.id}</td>
                <td className="p-3 font-medium text-sm">{inv.client}</td>
                <td className="p-3">
                  <span className={inv.structure === 'DZM A' ? 'dzm-badge-blue' : 'dzm-badge-orange'}>{inv.structure}</span>
                </td>
                <td className="p-3 text-sm">{formatFCFA(inv.ht)}</td>
                <td className="p-3 text-sm">{formatFCFA(inv.tva)}</td>
                <td className="p-3 text-sm">{formatFCFA(inv.ristourne)}</td>
                <td className="p-3 text-sm font-bold">{formatFCFA(inv.ttc)}</td>
                <td className="p-3 text-sm text-center">{inv.casiers}</td>
                <td className="p-3 text-sm text-center">{inv.retours}</td>
                <td className="p-3 text-sm opacity-60">{inv.date}</td>
                <td className="p-3"><StatusBadge status={inv.statut} /></td>
                <td className="p-3">
                  <button onClick={() => setDetailInvoice(inv)} className="p-2 hover:bg-white/10 rounded-lg transition-colors"><Eye size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {detailInvoice && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm" onClick={() => setDetailInvoice(null)}>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-dzm-card border border-dzm-border rounded-2xl w-full max-w-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-dzm-border flex justify-between items-center">
                <h3 className="text-xl font-display">Détail {detailInvoice.id}</h3>
                <button onClick={() => setDetailInvoice(null)}><X /></button>
              </div>
              <div className="p-6 space-y-3 text-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div><span className="opacity-40 text-xs uppercase">Client</span><p className="font-bold">{detailInvoice.client}</p></div>
                  <div><span className="opacity-40 text-xs uppercase">Structure</span><p><span className={detailInvoice.structure === 'DZM A' ? 'dzm-badge-blue' : 'dzm-badge-orange'}>{detailInvoice.structure}</span></p></div>
                  <div><span className="opacity-40 text-xs uppercase">Date</span><p>{detailInvoice.date}</p></div>
                  <div><span className="opacity-40 text-xs uppercase">Statut</span><p><StatusBadge status={detailInvoice.statut} /></p></div>
                </div>
                <hr className="border-dzm-border" />
                <div className="grid grid-cols-2 gap-3">
                  <div><span className="opacity-40 text-xs uppercase">Total HT</span><p className="font-bold">{formatFCFA(detailInvoice.ht)}</p></div>
                  <div><span className="opacity-40 text-xs uppercase">TVA (15%)</span><p>{formatFCFA(detailInvoice.tva)}</p></div>
                  <div><span className="opacity-40 text-xs uppercase">Ristourne</span><p>{formatFCFA(detailInvoice.ristourne)}</p></div>
                  <div><span className="opacity-40 text-xs uppercase">Total TTC</span><p className="font-bold text-lg">{formatFCFA(detailInvoice.ttc)}</p></div>
                </div>
                <hr className="border-dzm-border" />
                <div className="grid grid-cols-2 gap-3">
                  <div><span className="opacity-40 text-xs uppercase">Casiers vendus</span><p>{detailInvoice.casiers}</p></div>
                  <div><span className="opacity-40 text-xs uppercase">Casiers retournés</span><p>{detailInvoice.retours}</p></div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* New Invoice Modal */}
      <AnimatePresence>
        {isNewModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-dzm-card border border-dzm-border rounded-2xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col"
            >
              <div className="p-6 border-b border-dzm-border flex justify-between items-center shrink-0">
                <h3 className="text-xl font-display">Nouvelle Facture</h3>
                <button onClick={() => setIsNewModalOpen(false)}><X /></button>
              </div>
              <div className="p-6 space-y-4 overflow-y-auto custom-scrollbar">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold opacity-40">N° Facture</label>
                    <input className="dzm-input" value={`FA-2026-0${MOCK_INVOICES.length + 1}1`} readOnly />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold opacity-40">Client</label>
                    <input className="dzm-input" placeholder="Nom du client" value={newClient} onChange={(e) => setNewClient(e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold opacity-40">Structure</label>
                    <select className="dzm-input" value={newStructure} onChange={(e) => setNewStructure(e.target.value as 'DZM A' | 'DZM B')}>
                      <option>DZM A</option>
                      <option>DZM B</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold opacity-40">Date</label>
                    <input className="dzm-input" type="date" value={newDate} onChange={(e) => setNewDate(e.target.value)} />
                  </div>
                </div>

                {/* Product lines */}
                <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-bold">Produits</span>
                    <button onClick={() => setProductLines((prev) => [...prev, { produit: '', quantite: 0, prixUnitaire: 0, total: 0 }])} className="text-dzm-blue text-xs flex items-center gap-1 hover:underline">
                      <Plus size={14} /> Ajouter
                    </button>
                  </div>
                  <div className="space-y-2">
                    {productLines.map((line, idx) => (
                      <div key={idx} className="grid grid-cols-[1fr_80px_100px_100px_32px] gap-2 items-center">
                        <input className="dzm-input text-sm" placeholder="Produit" value={line.produit} onChange={(e) => updateProductLine(idx, 'produit', e.target.value)} />
                        <input className="dzm-input text-sm text-center" type="number" placeholder="Qté" value={line.quantite || ''} onChange={(e) => updateProductLine(idx, 'quantite', +e.target.value)} />
                        <input className="dzm-input text-sm text-right" type="number" placeholder="Prix U." value={line.prixUnitaire || ''} onChange={(e) => updateProductLine(idx, 'prixUnitaire', +e.target.value)} />
                        <div className="text-sm font-bold text-right">{formatFCFA(line.total)}</div>
                        <button onClick={() => setProductLines((prev) => prev.filter((_, i) => i !== idx))} className="p-1 hover:text-red-400"><Trash2 size={14} /></button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold opacity-40">Ristourne</label>
                    <input className="dzm-input" type="number" value={newRistourne || ''} onChange={(e) => setNewRistourne(+e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold opacity-40">Casiers vendus</label>
                    <input className="dzm-input" type="number" value={newCasiers || ''} onChange={(e) => setNewCasiers(+e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-bold opacity-40">Casiers retournés</label>
                    <input className="dzm-input" type="number" value={newRetours || ''} onChange={(e) => setNewRetours(+e.target.value)} />
                  </div>
                </div>

                {/* Summary */}
                <div className="dzm-card p-4 space-y-2">
                  <div className="flex justify-between text-sm"><span className="opacity-60">Total HT</span><span className="font-bold">{formatFCFA(totalHT)}</span></div>
                  <div className="flex justify-between text-sm"><span className="opacity-60">TVA (15%)</span><span>{formatFCFA(tvaCalc)}</span></div>
                  <div className="flex justify-between text-sm"><span className="opacity-60">Ristourne</span><span>-{formatFCFA(newRistourne)}</span></div>
                  <hr className="border-dzm-border" />
                  <div className="flex justify-between text-lg font-bold"><span>Total TTC</span><span>{formatFCFA(ttcCalc)}</span></div>
                </div>
              </div>
              <div className="p-6 bg-white/5 border-t border-dzm-border flex justify-end gap-3 shrink-0">
                <button onClick={() => setIsNewModalOpen(false)} className="px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">Annuler</button>
                <button className="dzm-btn-primary">Enregistrer la facture</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default InvoicesPage;
