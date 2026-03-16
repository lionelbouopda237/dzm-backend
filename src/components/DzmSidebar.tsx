import { useState } from 'react';
import { LayoutDashboard, FileText, CreditCard, Package, Bot, Download, Settings, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import dzmLogo from '@/assets/dzm-logo.png';

interface DzmSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard, emoji: '📊' },
  { id: 'invoices', label: 'Factures', icon: FileText, emoji: '📄' },
  { id: 'payments', label: 'Paiements', icon: CreditCard, emoji: '💳' },
  { id: 'products', label: 'Produits', icon: Package, emoji: '📦' },
  { id: 'ai', label: 'Assistant IA', icon: Bot, emoji: '🤖' },
  { id: 'export', label: 'Export', icon: Download, emoji: '📤' },
  { id: 'settings', label: 'Paramètres', icon: Settings, emoji: '⚙️' },
];

const DzmSidebar = ({ activeTab, onTabChange }: DzmSidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`${collapsed ? 'w-20' : 'w-72'} bg-dzm-sidebar border-r border-dzm-border flex flex-col transition-all duration-300 relative shrink-0`}
    >
      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-8 z-10 w-6 h-6 rounded-full bg-dzm-card border border-dzm-border flex items-center justify-center hover:bg-dzm-blue transition-colors"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>

      {/* Logo */}
      <div className={`p-6 ${collapsed ? 'px-4' : 'p-8'}`}>
        <img src={dzmLogo} alt="ETS DZM Logo" className={`${collapsed ? 'h-8' : 'h-12'} mb-4 transition-all`} />
        {!collapsed && (
          <>
            <h1 className="font-display font-bold text-xs uppercase tracking-widest opacity-40">
              Gestion Financière Intelligente
            </h1>
            <div className="flex gap-2 mt-4">
              <span className="dzm-badge-blue">DZM A</span>
              <span className="dzm-badge-orange">DZM B</span>
            </div>
          </>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === item.id
                ? 'bg-dzm-blue text-dzm-text shadow-lg shadow-dzm-blue/20'
                : 'hover:bg-white/5 opacity-60 hover:opacity-100'
            }`}
          >
            <item.icon size={20} />
            {!collapsed && <span className="font-medium text-sm">{item.label}</span>}
            {activeTab === item.id && !collapsed && (
              <motion.div
                layoutId="nav-indicator"
                className="ml-auto w-1.5 h-1.5 bg-dzm-text rounded-full"
              />
            )}
          </button>
        ))}
      </nav>

      {/* Status */}
      <div className={`p-6 border-t border-dzm-border ${collapsed ? 'px-4' : ''}`}>
        <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-500 uppercase tracking-widest">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          {!collapsed && 'Supabase Connecté'}
        </div>
      </div>
    </aside>
  );
};

export default DzmSidebar;
