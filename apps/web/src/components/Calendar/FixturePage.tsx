import React, { useMemo } from 'react';
import { FIXTURES, generateGoogleCalendarUrl } from '../../data/fixtures';
import type { Fixture } from '../../data/fixtures';
import { CalendarDays, Bell } from 'lucide-react';

export default function FixturePage() {
  // Gruplara göre maçları ayır
  const fixturesByDate = useMemo(() => {
    const map = new Map<string, Fixture[]>();
    FIXTURES.forEach(f => {
      if (!map.has(f.dateStr)) {
        map.set(f.dateStr, []);
      }
      map.get(f.dateStr)!.push(f);
    });
    return Array.from(map.entries());
  }, []);

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 'var(--space-5)' }}>
        <h2 className="text-2xl font-black grad-text">Tüm Fikstür</h2>
        <p className="text-muted text-sm">FIFA 2026 Dünya Kupası Resmi Maç Takvimi (TSİ)</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
        {fixturesByDate.map(([dateStr, matches]) => (
          <div key={dateStr} className="card card-p">
            <div className="card-header mb-4" style={{ borderBottom: '1px solid var(--border)', paddingBottom: 'var(--space-3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent)' }}>
                <CalendarDays size={20} />
                <h3 style={{ fontSize: 'var(--font-lg)', fontWeight: 'var(--weight-bold)' }}>{dateStr}</h3>
              </div>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {matches.map(match => (
                <div key={match.id} style={{ 
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-3)',
                  padding: 'var(--space-3)', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)',
                  borderLeft: '4px solid var(--accent)'
                }}>
                  <div style={{ minWidth: '80px', fontWeight: 'var(--weight-bold)', color: 'var(--text-primary)', textAlign: 'center' }}>
                    🕒 {match.time}
                  </div>
                  
                  <div style={{ flex: '1 1 200px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)' }}>
                    <div style={{ flex: 1, textAlign: 'right', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px', flexWrap: 'wrap-reverse' }}>
                      <span style={{ fontWeight: 'var(--weight-semibold)', textAlign: 'right' }}>{match.homeTeam}</span>
                      <span style={{ fontSize: '1.2rem' }}>{match.homeFlag}</span>
                    </div>
                    <div style={{ padding: '2px 8px', background: 'var(--bg-surface)', borderRadius: '8px', color: 'var(--text-muted)', fontSize: 'var(--font-xs)', fontWeight: 'var(--weight-bold)' }}>
                      VS
                    </div>
                    <div style={{ flex: 1, textAlign: 'left', display: 'flex', alignItems: 'center', justifyContent: 'flex-start', gap: '8px', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '1.2rem' }}>{match.awayFlag}</span>
                      <span style={{ fontWeight: 'var(--weight-semibold)', textAlign: 'left' }}>{match.awayTeam}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: 'var(--space-3)', width: '100%' }}>
                    <span className="badge badge-muted">{match.group}</span>
                    <a
                      href={generateGoogleCalendarUrl(match)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-primary"
                      style={{ display: 'flex', alignItems: 'center', gap: '6px', textDecoration: 'none', flex: 1, justifyContent: 'center', minWidth: '120px' }}
                      title="Google Takvime Ekle ve Alarm Kur"
                    >
                      <Bell size={14} /> Alarm
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
