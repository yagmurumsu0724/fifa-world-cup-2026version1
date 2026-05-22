import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { WC_TEAMS } from '../../data/worldCupData';
import { ChevronRight, Target, Activity, Users, MessageCircle } from 'lucide-react';

export default function OnboardingScreen() {
  const { dispatch } = useApp();
  const [step, setStep] = useState<1 | 2>(1);
  const [favTeam, setFavTeam] = useState<string | null>(null);
  const [interest, setInterest] = useState<'tactics' | 'live_scores' | 'players' | 'community' | null>(null);

  const handleComplete = () => {
    dispatch({
      type: 'SET_USER_PROFILE',
      profile: {
        hasCompletedOnboarding: true,
        favoriteTeamId: favTeam,
        primaryInterest: interest,
      }
    });
  };

  const sortedTeams = [...WC_TEAMS].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999, background: 'var(--bg-background)' }}>
      
      {/* Sinematik Arkaplan */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at top, var(--accent) 0%, transparent 40%)' }} />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 max-w-2xl mx-auto w-full fade-in">
        
        {step === 1 && (
          <div className="w-full slide-up">
            <div className="text-center mb-8">
              <div className="text-4xl mb-4">🏆</div>
              <h1 className="text-3xl font-black mb-2">Tarafını Seç</h1>
              <p className="text-muted">Turnuva boyunca hangi takımın kalbini attıracağını seç. Deneyim sana özel şekillenecek.</p>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(110px, 1fr))', gap: '12px', marginBottom: '32px', maxHeight: '50vh', overflowY: 'auto', paddingRight: '8px' }} className="custom-scrollbar">
              {/* Türkiye'yi başa sabitleyelim */}
              <button
                className={`flex flex-col items-center p-4 rounded-xl border transition-all ${favTeam === 'tur' ? 'border-accent bg-accent/10' : 'border-border bg-surface hover:border-white/20'}`}
                onClick={() => setFavTeam('tur')}
              >
                <span className="text-3xl mb-2">🇹🇷</span>
                <span className="font-bold">Türkiye</span>
              </button>
              
              {sortedTeams.filter(t => t.id !== 'tur').map(team => (
                <button
                  key={team.id}
                  className={`flex flex-col items-center p-4 rounded-xl border transition-all ${favTeam === team.id ? 'border-accent bg-accent/10' : 'border-border bg-surface hover:border-white/20'}`}
                  onClick={() => setFavTeam(team.id)}
                >
                  <span className="text-3xl mb-2">{team.flag}</span>
                  <span className="text-sm font-medium">{team.name}</span>
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center mt-auto">
              <button className="btn btn-ghost" onClick={() => { setFavTeam(null); setStep(2); }}>Geç</button>
              <button className="btn btn-primary" disabled={!favTeam} onClick={() => setStep(2)}>
                Devam Et <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="w-full slide-up">
            <div className="text-center mb-8">
              <div className="text-4xl mb-4">🎯</div>
              <h1 className="text-3xl font-black mb-2">Odak Noktan Ne?</h1>
              <p className="text-muted">Yapay zeka asistanımız sana hangi konularda daha fazla veri sunmalı?</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
              <button 
                className={`flex items-start gap-4 p-5 rounded-xl border transition-all text-left ${interest === 'tactics' ? 'border-accent bg-accent/10' : 'border-border bg-surface hover:border-white/20'}`}
                onClick={() => setInterest('tactics')}
              >
                <div className="p-3 rounded-lg bg-black/30 text-accent"><Target size={24} /></div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Taktik ve Analiz</h3>
                  <p className="text-sm text-muted">Isı haritaları, pas ağları, xG modelleri ve formasyon analizleri.</p>
                </div>
              </button>
              
              <button 
                className={`flex items-start gap-4 p-5 rounded-xl border transition-all text-left ${interest === 'live_scores' ? 'border-accent bg-accent/10' : 'border-border bg-surface hover:border-white/20'}`}
                onClick={() => setInterest('live_scores')}
              >
                <div className="p-3 rounded-lg bg-black/30 text-accent"><Activity size={24} /></div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Canlı Aksiyon</h3>
                  <p className="text-sm text-muted">Anlık skorlar, bildirimler ve en hızlı veri akışı.</p>
                </div>
              </button>

              <button 
                className={`flex items-start gap-4 p-5 rounded-xl border transition-all text-left ${interest === 'community' ? 'border-accent bg-accent/10' : 'border-border bg-surface hover:border-white/20'}`}
                onClick={() => setInterest('community')}
              >
                <div className="p-3 rounded-lg bg-black/30 text-accent"><MessageCircle size={24} /></div>
                <div>
                  <h3 className="font-bold text-lg mb-1">Topluluk ve Tahminler</h3>
                  <p className="text-sm text-muted">Kullanıcı anketleri, tahmin yarışmaları ve fan etkileşimi.</p>
                </div>
              </button>
            </div>

            <div className="flex justify-between items-center mt-auto">
              <button className="btn btn-ghost" onClick={() => setStep(1)}>Geri</button>
              <button className="btn btn-primary" onClick={handleComplete}>
                Platforma Gir <ChevronRight size={18} />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
