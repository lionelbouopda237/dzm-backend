import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Bot, Send, Mic } from 'lucide-react';
import { MOCK_INVOICES, MOCK_PAYMENTS, MOCK_PRODUCTS, formatFCFA } from '@/lib/data';

interface Msg {
  role: 'user' | 'ai';
  content: string;
}

const quickActions = [
  { emoji: '📊', label: 'Produits moteurs' },
  { emoji: '🏢', label: 'Analyse DZM A' },
  { emoji: '🏢', label: 'Analyse DZM B' },
  { emoji: '⚔️', label: 'Duel DZM A vs DZM B' },
  { emoji: '📅', label: 'Activité du jour' },
  { emoji: '⚠️', label: 'Points de vigilance' },
  { emoji: '💰', label: 'Paiements en attente' },
  { emoji: '🔎', label: 'Recherche intelligente' },
  { emoji: '🏆', label: 'Structures les plus actives' },
  { emoji: '📦', label: 'Stock casiers' },
];

const getGreeting = () => {
  const h = new Date().getHours();
  if (h >= 6 && h < 12) return '🌅 Bonjour ! Belle matinée pour analyser vos finances. Je suis prêt à vous aider !';
  if (h >= 12 && h < 18) return '☀️ Bon après-midi ! Que souhaitez-vous analyser aujourd\'hui ?';
  if (h >= 18 && h < 23) return '🌙 Bonsoir ! Récapitulons ensemble la journée de ETS DZM.';
  return '🌟 Bonne nuit ! Voici un résumé de votre activité.';
};

const generateResponse = (q: string): string => {
  const ql = q.toLowerCase();
  const dzmA = MOCK_INVOICES.filter((i) => i.structure === 'DZM A');
  const dzmB = MOCK_INVOICES.filter((i) => i.structure === 'DZM B');
  const caA = dzmA.reduce((s, i) => s + i.ttc, 0);
  const caB = dzmB.reduce((s, i) => s + i.ttc, 0);

  if (ql.includes('produits moteurs') || ql.includes('produit'))
    return `🏆 **Top 3 Produits Moteurs :**\n\n1. **Casier Beaufort 65cl** — 450 casiers (52%)\n2. **Casier Mutzig 65cl** — 280 casiers (33%)\n3. **Casier Top Ananas 35cl** — 130 casiers (15%)\n\nLe Beaufort domine largement avec plus de la moitié des ventes.`;
  if (ql.includes('dzm a') && !ql.includes('dzm b') && !ql.includes('duel'))
    return `🏢 **Analyse DZM A :**\n\n• ${dzmA.length} factures émises\n• CA total : ${formatFCFA(caA)}\n• ${dzmA.filter((i) => i.statut === 'payé').length} payées, ${dzmA.filter((i) => i.statut === 'en attente').length} en attente\n• ${dzmA.reduce((s, i) => s + i.casiers, 0)} casiers vendus\n• 1 anomalie détectée (FA-2026-005)`;
  if (ql.includes('dzm b') && !ql.includes('dzm a') && !ql.includes('duel'))
    return `🏢 **Analyse DZM B :**\n\n• ${dzmB.length} factures émises\n• CA total : ${formatFCFA(caB)}\n• ${dzmB.filter((i) => i.statut === 'payé').length} payées, ${dzmB.filter((i) => i.statut === 'en attente').length} en attente\n• ${dzmB.reduce((s, i) => s + i.casiers, 0)} casiers vendus\n• 1 anomalie détectée (FA-2026-010)`;
  if (ql.includes('duel') || (ql.includes('dzm a') && ql.includes('dzm b')))
    return `⚔️ **Duel DZM A vs DZM B :**\n\n| Critère | DZM A | DZM B |\n|---------|-------|-------|\n| CA | ${formatFCFA(caA)} | ${formatFCFA(caB)} |\n| Factures | ${dzmA.length} | ${dzmB.length} |\n| Casiers | ${dzmA.reduce((s, i) => s + i.casiers, 0)} | ${dzmB.reduce((s, i) => s + i.casiers, 0)} |\n\n🏆 **DZM A** est en tête avec ${Math.round(((caA - caB) / caB) * 100)}% de CA en plus.`;
  if (ql.includes('vigilance') || ql.includes('alerte'))
    return `⚠️ **Points de Vigilance :**\n\n1. FA-2026-005 (Cave Modern) — Total TTC incohérent\n2. FA-2026-010 (Cave du Centre) — TVA suspecte\n3. Casiers retournés DZM A inférieurs de 12% à la moyenne\n4. Produit inconnu détecté dans FA-2026-005`;
  if (ql.includes('paiement') && ql.includes('attente'))
    return `💰 **Paiements en attente :**\n\n1. ${formatFCFA(107250)} — Snack Chez Marie (FA-2026-003) via Wave\n2. ${formatFCFA(296750)} — Hôtel des Voyageurs (FA-2026-008) via MTN MoMo\n\nTotal en attente : **${formatFCFA(404000)}**`;
  if (ql.includes('stock') || ql.includes('casier'))
    return `📦 **Stock Casiers :**\n\n• Casiers vendus total : ${MOCK_INVOICES.reduce((s, i) => s + i.casiers, 0)}\n• Casiers retournés : ${MOCK_INVOICES.reduce((s, i) => s + i.retours, 0)}\n• Solde net : ${MOCK_INVOICES.reduce((s, i) => s + i.casiers - i.retours, 0)} casiers\n\n📌 Conseil : Vérifiez les retours de Cave Modern (0 retours sur 12 casiers).`;
  if (ql.includes('activ'))
    return `📅 **Activité du jour :**\n\n• 08:15 — Facture FA-2026-004 créée\n• 09:30 — Paiement TXN-067 reçu (Orange Money)\n• 10:45 — Anomalie détectée FA-2026-005\n• 14:00 — Nouveau client ajouté\n• 15:30 — Rapprochement automatique FA-006 ↔ TXN-069`;
  if (ql.includes('structure') && ql.includes('activ'))
    return `🏆 **Structures les plus actives :**\n\n1. **DZM A** — 5 factures, CA ${formatFCFA(caA)}\n2. **DZM B** — 5 factures, CA ${formatFCFA(caB)}\n\nDZM A génère 71% du chiffre d'affaires total.`;

  return `Sur la base de vos données de mars, voici ce que je peux vous dire :\n\n• **${MOCK_INVOICES.length} factures** pour un total de **${formatFCFA(MOCK_INVOICES.reduce((s, i) => s + i.ttc, 0))}**\n• **${MOCK_PAYMENTS.length} paiements** enregistrés\n• **${MOCK_PRODUCTS.length} produits** référencés\n\nPosez-moi une question plus précise pour une analyse détaillée ! 📊`;
};

const AIAssistantPage = () => {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ role: 'ai', content: getGreeting() }]);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text?: string) => {
    const msg = text || input;
    if (!msg.trim()) return;
    const newMsgs: Msg[] = [...messages, { role: 'user', content: msg }];
    setMessages(newMsgs);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setMessages([...newMsgs, { role: 'ai', content: generateResponse(msg) }]);
      setIsTyping(false);
    }, 800 + Math.random() * 800);
  };

  return (
    <div className="h-[calc(100vh-180px)] flex flex-col gap-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-2xl font-display">🤖 Assistant IA DZM</h2>
          <p className="text-xs opacity-40">Propulsé par Gemini AI • Connecté à vos données temps réel</p>
        </div>
      </div>

      {/* Quick actions */}
      <div className="flex flex-wrap gap-2">
        {quickActions.map((a) => (
          <button
            key={a.label}
            onClick={() => handleSend(a.label)}
            className="px-3 py-1.5 bg-white/5 border border-dzm-border rounded-full text-xs hover:bg-dzm-blue/20 hover:border-dzm-blue/50 transition-all"
          >
            {a.emoji} {a.label}
          </button>
        ))}
      </div>

      {/* Chat */}
      <div className="dzm-card flex-1 flex flex-col p-6 overflow-hidden">
        <div ref={scrollRef} className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
          {messages.map((m, i) => (
            <motion.div
              initial={{ opacity: 0, x: m.role === 'user' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              key={i}
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                m.role === 'user'
                  ? 'bg-dzm-blue rounded-tr-none'
                  : 'dzm-card dzm-card-glow border border-dzm-blue/20 rounded-tl-none'
              }`}>
                {m.role === 'ai' && <Bot size={14} className="mb-2 text-dzm-blue" />}
                {m.content}
              </div>
            </motion.div>
          ))}
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="dzm-card p-4 rounded-2xl rounded-tl-none">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-dzm-blue rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-dzm-blue rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-dzm-blue rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div className="mt-6 relative">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="dzm-input pr-24"
            placeholder="Posez votre question sur vos ventes, stocks ou anomalies..."
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors opacity-40"><Mic size={20} /></button>
            <button onClick={() => handleSend()} className="p-2 bg-dzm-blue rounded-lg hover:bg-dzm-blue/80 transition-colors"><Send size={20} /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistantPage;
