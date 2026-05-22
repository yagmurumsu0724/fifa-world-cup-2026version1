import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { t } from '../../i18n/translations';
import { Send, Bot, Lock, GitMerge, BarChart3, MessageSquare, ChevronRight } from 'lucide-react';
import { getTeamById, WC_FIXTURES } from '../../data/worldCupData';

const QUICK_QUESTIONS = [
  'Arda Güler bu maçta nasıl bir rol üstlendi?',
  'Türkiye\'nin en büyük güçlü yönleri neler?',
  'Canlı maçı analiz et',
  'Hakan Çalhanoğlu taktik analizi',
  'Semih Kılıçsoy\'un potansiyeli',
];

export default function AIInsights() {
  const { state, sendAIMessage } = useApp();
  const locale = state.preferences.locale;
  const { aiMessages, sessionType, aiQueryCount } = state;
  const [input, setInput] = useState('');
  const [activeView, setActiveView] = useState<'chat' | 'simulator'>('simulator');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const isGuestLimited = sessionType === 'guest' && aiQueryCount >= 2;

  const favTeamId = state.userProfile.favoriteTeamId || 'tur';
  const favTeam = getTeamById(favTeamId) || getTeamById('tur')!;

  useEffect(() => {
    if (activeView === 'chat') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [aiMessages, activeView]);

  const handleSend = () => {
    if (!input.trim() || isGuestLimited) return;
    sendAIMessage(input.trim());
    setInput('');
    inputRef.current?.focus();
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Basit markdown render
  const renderMarkdown = (text: string) => {
    return text
      .split('\n')
      .map((line, i) => {
        if (line.startsWith('**') && line.endsWith('**')) {
          return <strong key={i} style={{ color: 'var(--accent)' }}>{line.slice(2, -2)}</strong>;
        }
        return line
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>');
      });
  };

  const formatMessage = (content: string) => {
    const lines = content.split('\n');
    return lines.map((line, i) => {
      const boldLine = line.replace(/\*\*(.*?)\*\*/g, (_, m) => `<span style="color:var(--accent);font-weight:700">${m}</span>`);
      return (
        <span key={i}>
          <span dangerouslySetInnerHTML={{ __html: boldLine }} />
          {i < lines.length - 1 && <br />}
        </span>
      );
    });
  };

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 'var(--space-5)' }}>
        <h2 className="text-2xl font-black grad-text">Yapay Zeka Merkezi</h2>
        <p className="text-muted text-sm">Gerçek zamanlı taktik analizler ve turnuva simülasyonları</p>
      </div>

      <div className="flex gap-2 mb-6 p-1 bg-surface border border-border rounded-lg inline-flex">
        <button
          className={`px-4 py-2 rounded-md text-sm font-bold flex items-center gap-2 transition-all ${activeView === 'simulator' ? 'bg-accent text-white' : 'text-muted hover:text-white'}`}
          onClick={() => setActiveView('simulator')}
        >
          <BarChart3 size={16} /> Turnuva Simülatörü
        </button>
        <button
          className={`px-4 py-2 rounded-md text-sm font-bold flex items-center gap-2 transition-all ${activeView === 'chat' ? 'bg-accent text-white' : 'text-muted hover:text-white'}`}
          onClick={() => setActiveView('chat')}
        >
          <MessageSquare size={16} /> Taktik Sohbet
        </button>
      </div>

      {activeView === 'simulator' && (
        <div className="slide-up flex flex-col gap-6">
          <div className="card p-6 border-accent/20">
            <h3 className="text-xl font-bold flex items-center gap-2 mb-4">
              <Bot className="text-accent" /> {favTeam.name} - Grup İhtimalleri (Açıklanabilir AI)
            </h3>
            <p className="text-sm text-secondary mb-6">Monte Carlo simülasyonları ve geçmiş turnuva dataları kullanılarak {favTeam.group} Grubu için 10,000 simülasyon çalıştırıldı.</p>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
              <div style={{ flex: '1 1 200px' }} className="bg-surface border border-border rounded-xl p-4">
                <div className="text-xs text-muted mb-1 uppercase tracking-wider font-bold">Liderlik</div>
                <div className="text-3xl font-black text-white">%32.4</div>
                <div className="text-[10px] text-accent mt-1">En olası senaryo: 7 Puan</div>
              </div>
              <div className="bg-surface border border-border rounded-xl p-4">
                <div className="text-xs text-muted mb-1 uppercase tracking-wider font-bold">2. Sıra (Doğrudan Çıkış)</div>
                <div className="text-3xl font-black text-white">%41.8</div>
                <div className="text-[10px] text-accent mt-1">En olası senaryo: 5 Puan</div>
              </div>
              <div className="bg-surface border border-border rounded-xl p-4">
                <div className="text-xs text-muted mb-1 uppercase tracking-wider font-bold">Elenecek</div>
                <div className="text-3xl font-black text-gray-500">%25.8</div>
                <div className="text-[10px] text-muted mt-1">Kritik maç: 2. Hafta</div>
              </div>
            </div>

            <div className="bg-black/30 p-4 rounded-lg border border-white/5">
              <h4 className="font-bold text-sm mb-2 text-accent">AI Analiz Notu</h4>
              <p className="text-xs text-muted leading-relaxed">
                {favTeam.name}, {favTeam.group} grubunda rakiplerine kıyasla merkez orta saha hakimiyeti (xMidControl = %58) avantajına sahip. 
                Savunma arkasına atılacak uzun toplarda yaşanan xG açığı (-0.24) en büyük risk.
              </p>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-xl font-bold flex items-center gap-2 mb-6">
              <GitMerge className="text-accent" /> Öngörülen Eşleşme Ağacı (Bracket)
            </h3>
            
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 relative">
              <div className="w-full md:w-1/4 space-y-4">
                <div className="text-xs font-bold text-muted uppercase text-center mb-2">Son 32</div>
                <div className="bg-surface border border-accent/40 rounded-lg p-3 text-center">
                  <div className="font-black text-white">{favTeam.name}</div>
                  <div className="text-[10px] text-accent mt-1">D Grubu Lideri / İkincisi</div>
                </div>
                <div className="bg-surface border border-border rounded-lg p-3 text-center opacity-50">
                  <div className="font-bold text-muted">A Grubu 2.si</div>
                  <div className="text-[10px] mt-1">Meksika veya Çekya</div>
                </div>
              </div>

              <div className="hidden md:flex w-16 items-center justify-center text-muted">
                <ChevronRight size={24} />
              </div>

              <div className="w-full md:w-1/4 space-y-4">
                <div className="text-xs font-bold text-muted uppercase text-center mb-2">Son 16</div>
                <div className="bg-surface border border-border rounded-lg p-3 text-center border-dashed">
                  <div className="font-black text-muted">?</div>
                  <div className="text-[10px] mt-1">Olası Rakip: Fransa</div>
                </div>
              </div>

              <div className="hidden md:flex w-16 items-center justify-center text-muted">
                <ChevronRight size={24} />
              </div>

              <div className="w-full md:w-1/4 space-y-4">
                <div className="text-xs font-bold text-muted uppercase text-center mb-2">Çeyrek Final</div>
                <div className="bg-surface border border-border rounded-lg p-3 text-center border-dashed opacity-30">
                  <div className="font-black">...</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeView === 'chat' && (
        <div className="slide-up">
          {/* Durum Çubuğu */}
          <div style={{
            display: 'flex', gap: 'var(--space-3)', alignItems: 'center',
            padding: 'var(--space-3) var(--space-4)',
            background: 'var(--bg-glass)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-4)',
            flexWrap: 'wrap',
          }}>
            <Bot size={18} style={{ color: 'var(--accent)', flexShrink: 0 }} />
            <div>
              <div style={{ fontSize: 'var(--font-sm)', fontWeight: 'var(--weight-semibold)', color: 'var(--text-primary)' }}>
                {favTeam.name} AI Taktik Asistanı
              </div>
              <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>
                Canlı maç verisi · Skor: {state.match.score.home}-{state.match.score.away} · {state.match.minute}. dk
              </div>
            </div>
            <div style={{ marginLeft: 'auto', display: 'flex', gap: 'var(--space-2)' }}>
              {sessionType === 'guest' ? (
                <span className="badge badge-warning">👤 Misafir · {2 - aiQueryCount}/2 hak</span>
              ) : (
                <span className="badge badge-success">✅ Üye · Sınırsız</span>
              )}
            </div>
          </div>

          {/* Hızlı Sorular */}
          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-4)' }}>
            {QUICK_QUESTIONS.map((q, i) => (
              <button
                key={i}
                id={`btn-quick-q-${i}`}
                className="btn btn-ghost btn-sm"
                style={{ fontSize: '11px' }}
                onClick={() => !isGuestLimited && (setInput(q))}
                disabled={isGuestLimited}
                aria-label={`Hızlı soru: ${q}`}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Chat Penceresi */}
          <div className="chat-container">
            <div className="chat-messages" role="log" aria-live="polite" aria-label="AI Sohbet Mesajları">
              {aiMessages.map(msg => (
                <div key={msg.id} className={`chat-bubble ${msg.role}${msg.isLoading ? ' loading' : ''}`}>
                  {msg.isLoading ? (
                    <>
                      <div className="chat-typing-dot" />
                      <div className="chat-typing-dot" />
                      <div className="chat-typing-dot" />
                    </>
                  ) : (
                    <div>{formatMessage(msg.content)}</div>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Misafir Limiti Uyarısı */}
            {isGuestLimited && (
              <div style={{
                padding: 'var(--space-3) var(--space-4)',
                background: 'rgba(234,179,8,0.1)',
                borderTop: '1px solid rgba(234,179,8,0.3)',
                display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
              }}>
                <Lock size={16} style={{ color: '#f59e0b' }} />
                <span style={{ fontSize: 'var(--font-xs)', color: '#f59e0b' }}>
                  {t('ai.guestLimit', locale)} —
                </span>
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => { /* Dispatch authenticate */ }}
                >
                  Üye Ol
                </button>
              </div>
            )}

            {/* Input */}
            <div className="chat-input-area">
              <textarea
                ref={inputRef}
                id="chat-input"
                className="chat-input"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder={isGuestLimited ? '🔒 Devam etmek için üye olun' : t('ai.placeholder', locale)}
                disabled={isGuestLimited}
                rows={2}
                maxLength={500}
                aria-label="AI'ya mesaj yaz"
                style={{ resize: 'none' }}
              />
              <button
                id="btn-chat-send"
                className="btn btn-primary"
                onClick={handleSend}
                disabled={!input.trim() || isGuestLimited}
                aria-label={t('ai.send', locale)}
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)', marginTop: 'var(--space-4)', textAlign: 'center' }}>
        ℹ️ Yapay zeka tahminleri ve taktiksel analizler, yalnızca 2026 Dünya Kupası verileri ve genel istatistiksel modeller kullanılarak oluşturulmuştur.
      </p>
    </div>
  );
}
