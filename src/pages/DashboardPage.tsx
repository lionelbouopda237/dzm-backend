import { motion } from 'framer-motion';
import { FileText, CreditCard, Plus, CheckCircle2, Clock, Package, Bot, AlertTriangle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { MOCK_INVOICES, MOCK_PAYMENTS, MOCK_PRODUCTS, formatFCFA, CHART_DATA, PIE_DATA, ACTIVITY_TIMELINE } from '@/lib/data';

const Dashboard = () => {
  const totalFacture = MOCK_INVOICES.reduce((s, i) => s + i.ttc, 0);
  const totalRecu = MOCK_PAYMENTS.filter(p => p.status === 'payé').reduce((s, p) => s + p.amount, 0);
  const totalCasiers = MOCK_INVOICES.reduce((s, i) => s + i.casiers, 0);

  const kpis = [
    { label: 'Total Factures', val: MOCK_INVOICES.length.toString(), icon: <FileText size={20} />, color: '#1a3fcc' },
    { label: 'Total Paiements', val: MOCK_PAYMENTS.length.toString(), icon: <CreditCard size={20} />, color: '#d4600a' },
    { label: 'Montant Facturé', val: new Intl.NumberFormat('fr-FR').format(totalFacture), icon: <Plus size={20} />, color: '#1a3fcc', suffix: 'FCFA' },
    { label: 'Montant Reçu', val: new Intl.NumberFormat('fr-FR').format(totalRecu), icon: <CheckCircle2 size={20} />, color: '#10b981', suffix: 'FCFA' },
    { label: 'Reste à Payer', val: new Intl.NumberFormat('fr-FR').format(totalFacture - totalRecu), icon: <Clock size={20} />, color: '#ef4444', suffix: 'FCFA' },
    { label: 'Casiers Vendus', val: totalCasiers.toString(), icon: <Package size={20} />, color: '#d4600a' },
  ];

  const topProducts = [
    { nom: 'Casier Beaufort 65cl', qty: 450, pct: 52, color: '#1a3fcc' },
    { nom: 'Casier Mutzig 65cl', qty: 280, pct: 33, color: '#d4600a' },
    { nom: 'Casier Top Ananas 35cl', qty: 130, pct: 15, color: '#ef4444' },
  ];

  const alerts = [
    'Total incohérent FA-005',
    'TVA incohérente FA-010',
    'Casiers suspects (Cave Modern)',
    'Produit inconnu détecté',
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {kpis.map((kpi, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="dzm-card p-4"
            style={{ borderTop: `4px solid ${kpi.color}` }}
          >
            <div className="flex justify-between items-start mb-2 opacity-60">
              <span className="text-xs font-medium uppercase tracking-tight">{kpi.label}</span>
              {kpi.icon}
            </div>
            <div className="text-xl font-bold font-display">{kpi.val}</div>
            {kpi.suffix && <div className="text-[10px] opacity-40">{kpi.suffix}</div>}
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="dzm-card p-6">
          <h3 className="font-display text-lg mb-6">Évolution mensuelle (DZM A vs B)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA}>
                <defs>
                  <linearGradient id="colorA" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1a3fcc" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#1a3fcc" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorB" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d4600a" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#d4600a" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(255,255,255,0.3)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 1000000).toFixed(1)}M`} />
                <Tooltip contentStyle={{ backgroundColor: '#131927', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, color: '#eef0f6' }} formatter={(v: number) => formatFCFA(v)} />
                <Area type="monotone" dataKey="dzmA" name="DZM A" stroke="#1a3fcc" fillOpacity={1} fill="url(#colorA)" strokeWidth={3} />
                <Area type="monotone" dataKey="dzmB" name="DZM B" stroke="#d4600a" fillOpacity={1} fill="url(#colorB)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="dzm-card p-6">
          <h3 className="font-display text-lg mb-6">Répartition CA</h3>
          <div className="h-[300px] flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={PIE_DATA} innerRadius={80} outerRadius={100} paddingAngle={5} dataKey="value">
                  {PIE_DATA.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#131927', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, color: '#eef0f6' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-4 pr-8">
              {PIE_DATA.map((d) => (
                <div key={d.name} className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                  <div>
                    <div className="text-xs opacity-60">{d.name}</div>
                    <div className="font-bold">{d.value}%</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Top Products */}
      <div className="dzm-card p-6">
        <h3 className="font-display text-lg mb-4">🏆 Top 3 Produits Moteurs</h3>
        <div className="space-y-4">
          {topProducts.map((p, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="text-sm font-medium w-48">{p.nom}</span>
              <span className="text-xs opacity-60 w-24">{p.qty} casiers</span>
              <div className="flex-1 h-3 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${p.pct}%` }}
                  transition={{ duration: 1, delay: i * 0.2 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: p.color }}
                />
              </div>
              <span className="text-sm font-bold w-12 text-right">{p.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Vigilance + AI Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-display text-lg flex items-center gap-2">
            <Bot size={20} className="text-dzm-blue" /> Conseils IA
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="dzm-card dzm-card-glow p-4 border-l-4 border-l-dzm-blue bg-dzm-blue/5">
              <p className="text-sm leading-relaxed">
                🤖 "Le volume de casiers retournés pour <strong>DZM A</strong> est inférieur de 12% à la moyenne. Vérifiez les stocks chez Bar Central."
              </p>
            </div>
            <div className="dzm-card p-4 border-l-4 border-l-dzm-orange bg-dzm-orange/5">
              <p className="text-sm leading-relaxed">
                🤖 "Optimisation : Les paiements via <strong>Wave</strong> ont augmenté de 35%. Envisagez de centraliser vos flux DZM B sur ce canal."
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-display text-lg flex items-center gap-2 text-red-500">
            <AlertTriangle size={20} /> Points de Vigilance
          </h3>
          <div className="space-y-2">
            {alerts.map((err, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-xs text-red-400">
                <AlertTriangle size={14} /> {err}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="dzm-card p-6">
        <h3 className="font-display text-lg mb-4">📅 Activité du Jour</h3>
        <div className="space-y-0">
          {ACTIVITY_TIMELINE.map((a, i) => (
            <div key={i} className="flex gap-4 relative">
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full ${a.type === 'alerte' ? 'bg-red-500' : a.type === 'paiement' ? 'bg-emerald-500' : 'bg-dzm-blue'}`} />
                {i < ACTIVITY_TIMELINE.length - 1 && <div className="w-px flex-1 bg-white/10 my-1" />}
              </div>
              <div className="pb-4">
                <span className="text-xs font-mono opacity-40">{a.time}</span>
                <p className="text-sm">{a.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
