import { motion } from 'framer-motion';
import { Package, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MOCK_PRODUCTS, formatFCFA } from '@/lib/data';

const ProductsPage = () => {
  const totalRefs = MOCK_PRODUCTS.length;
  const totalCasiers = MOCK_PRODUCTS.reduce((s, p) => s + p.quantite, 0);
  const totalCA = MOCK_PRODUCTS.reduce((s, p) => s + p.caTotal, 0);
  const leader = MOCK_PRODUCTS[0].nom;

  const chartData = MOCK_PRODUCTS.map((p) => ({ name: p.nom.replace('Casier ', ''), ca: p.caTotal }));

  const TendanceIcon = ({ t }: { t: string }) => {
    if (t === 'hausse') return <TrendingUp size={14} className="text-emerald-400" />;
    if (t === 'baisse') return <TrendingDown size={14} className="text-red-400" />;
    return <Minus size={14} className="text-yellow-400" />;
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total références', val: totalRefs, color: '#1a3fcc' },
          { label: 'Casiers vendus', val: totalCasiers, color: '#d4600a' },
          { label: 'CA total', val: formatFCFA(totalCA), color: '#10b981' },
          { label: 'Produit leader', val: leader, color: '#1a3fcc', small: true },
        ].map((s, i) => (
          <div key={i} className="dzm-card p-4" style={{ borderTop: `3px solid ${s.color}` }}>
            <div className="flex items-center gap-2 mb-1 opacity-60 text-xs uppercase"><Package size={16} />{s.label}</div>
            <div className={`font-bold font-display ${s.small ? 'text-sm' : 'text-xl'}`}>{s.val}</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="dzm-card p-6">
        <h3 className="font-display text-lg mb-6">Chiffre d'affaires par produit</h3>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="rgba(255,255,255,0.3)" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip contentStyle={{ backgroundColor: '#131927', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 8, color: '#eef0f6' }} formatter={(v: number) => formatFCFA(v)} />
              <Bar dataKey="ca" fill="#1a3fcc" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table */}
      <div className="dzm-card overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-dzm-border bg-white/5">
              {['Produit', 'Quantité', 'Prix unitaire', 'CA total', 'Factures', 'Structure', 'Tendance'].map((h) => (
                <th key={h} className="p-3 text-[10px] font-bold uppercase opacity-40">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {MOCK_PRODUCTS.map((p, i) => (
              <tr key={i} className="border-b border-white/[0.03] hover:bg-white/5 transition-colors">
                <td className="p-3 font-medium">{p.nom}</td>
                <td className="p-3">{p.quantite}</td>
                <td className="p-3">{formatFCFA(p.prixUnitaire)}</td>
                <td className="p-3 font-bold">{formatFCFA(p.caTotal)}</td>
                <td className="p-3">{p.facturesAssociees}</td>
                <td className="p-3 text-sm">{p.structure}</td>
                <td className="p-3"><TendanceIcon t={p.tendance} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default ProductsPage;
