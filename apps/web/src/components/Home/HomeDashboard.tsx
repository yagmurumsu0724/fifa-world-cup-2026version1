import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { FIXTURES, generateGoogleCalendarUrl } from '../../data/fixtures';
import { CalendarDays, Bell, ArrowRight } from 'lucide-react';
import { t } from '../../i18n/translations';

export default function HomeDashboard() {
  const { state, dispatch } = useApp();
  
  // Örnek: İlk 3 maçı "Yaklaşan Maçlar" olarak al
  const upcomingMatches = useMemo(() => {
    return FIXTURES.slice(0, 3);
  }, []);

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 'var(--space-5)' }}>
        <h2 className="text-2xl font-black grad-text">Günün Maçları</h2>
        <p className="text-muted text-sm">Gerçek zamanlı FIFA 2026 Takvimi</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {/* Yaklaşan Ana Maç Kartı */}
        {upcomingMatches[0] && (
          <div className="card card-p" style={{ position: 'relative', overflow: 'hidden', padding: 'var(--space-6) var(--space-4)' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', background: 'var(--gradient-accent)' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
              <span className="badge badge-accent" style={{ animation: 'live-pulse 2s infinite' }}>SIRADAKİ MAÇ</span>
              <span style={{ color: 'var(--text-muted)', fontSize: 'var(--font-sm)' }}>
                {upcomingMatches[0].dateStr} · {upcomingMatches[0].time} TSİ
              </span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-6)', margin: 'var(--space-4) 0', flexWrap: 'wrap' }}>
              <div style={{ textAlign: 'center', flex: '1 1 100px' }}>
                <div style={{ fontSize: '4rem', filter: 'drop-shadow(0 0 10px rgba(0,0,0,0.5))' }}>{upcomingMatches[0].homeFlag}</div>
                <div style={{ fontSize: 'var(--font-lg)', fontWeight: 'var(--weight-black)', marginTop: 'var(--space-2)' }}>
                  {upcomingMatches[0].homeTeam}
                </div>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-2)', flex: '0 0 auto' }}>
                <div style={{ fontSize: 'var(--font-sm)', color: 'var(--text-muted)', letterSpacing: '2px' }}>VS</div>
                <div style={{ padding: 'var(--space-2) var(--space-4)', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                  <span style={{ fontSize: 'var(--font-md)', fontWeight: 'var(--weight-bold)' }}>{upcomingMatches[0].group}</span>
                </div>
              </div>
              
              <div style={{ textAlign: 'center', flex: '1 1 100px' }}>
                <div style={{ fontSize: '4rem', filter: 'drop-shadow(0 0 10px rgba(0,0,0,0.5))' }}>{upcomingMatches[0].awayFlag}</div>
                <div style={{ fontSize: 'var(--font-lg)', fontWeight: 'var(--weight-black)', marginTop: 'var(--space-2)' }}>
                  {upcomingMatches[0].awayTeam}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 'var(--space-5)' }}>
              <a
                href={generateGoogleCalendarUrl(upcomingMatches[0])}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
                style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <Bell size={18} /> Google Takvime Ekle (Alarm Kur)
              </a>
            </div>
          </div>
        )}

        {/* Diğer Maçlar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 'var(--space-4)', marginBottom: 'var(--space-2)' }}>
          <h3 className="text-xl font-bold">Yaklaşan Diğer Maçlar</h3>
          <button 
            className="btn btn-ghost btn-sm" 
            onClick={() => dispatch({ type: 'SET_TAB', tab: 'fixture' })}
            style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
          >
            Tüm Fikstür <ArrowRight size={14} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
          {upcomingMatches.slice(1).map(match => (
            <div key={match.id} className="card" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', padding: 'var(--space-3) var(--space-4)', gap: 'var(--space-4)', justifyContent: 'center' }}>
              <div style={{ minWidth: '100px', display: 'flex', flexDirection: 'column', textAlign: 'center' }}>
                <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>{match.dateStr}</span>
                <span style={{ fontSize: 'var(--font-md)', fontWeight: 'var(--weight-black)', color: 'var(--text-primary)' }}>{match.time}</span>
              </div>
              
              <div style={{ flex: '1 1 200px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '1.5rem' }}>{match.homeFlag}</span>
                <span style={{ fontWeight: 'var(--weight-semibold)', width: '100px', textAlign: 'center' }}>{match.homeTeam}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: 'var(--font-sm)' }}>vs</span>
                <span style={{ fontWeight: 'var(--weight-semibold)', width: '100px', textAlign: 'center' }}>{match.awayTeam}</span>
                <span style={{ fontSize: '1.5rem' }}>{match.awayFlag}</span>
              </div>

              <a
                href={generateGoogleCalendarUrl(match)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost btn-sm"
                style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px', width: '100%', justifyContent: 'center', borderTop: '1px solid var(--border)', paddingTop: '8px' }}
                title="Alarm Kur"
              >
                <Bell size={16} /> Alarm Kur
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
