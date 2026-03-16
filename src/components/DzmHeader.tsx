import { useState, useEffect } from 'react';

interface DzmHeaderProps {
  title: string;
}

const PAGE_TITLES: Record<string, string> = {
  dashboard: 'Tableau de bord',
  invoices: 'Factures',
  payments: 'Paiements',
  products: 'Produits',
  ai: 'Assistant IA',
  export: 'Export',
  settings: 'Paramètres',
};

const DzmHeader = ({ title }: DzmHeaderProps) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="h-20 border-b border-dzm-border px-8 flex items-center justify-between dzm-glass z-10 shrink-0">
      <h2 className="font-display text-xl">{PAGE_TITLES[title] || title}</h2>

      <div className="flex items-center gap-6">
        <div className="text-right hidden md:block">
          <div className="text-sm font-bold">{time.toLocaleTimeString('fr-FR')}</div>
          <div className="text-[10px] opacity-40 uppercase font-bold tracking-tighter">
            {time.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>
        <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-dzm-blue to-dzm-orange p-[2px]">
          <div className="h-full w-full rounded-full bg-dzm-sidebar flex items-center justify-center font-bold text-xs">
            JD
          </div>
        </div>
      </div>
    </header>
  );
};

export default DzmHeader;
