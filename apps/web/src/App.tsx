import React, { Suspense } from 'react';
import './index.css';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/layout/Navbar';
import HomeDashboard from './components/Home/HomeDashboard';
import FixturePage from './components/Calendar/FixturePage';
import { SettingsPanel } from './components/Community/CommunityAndSettings';
import ToastContainer from './components/shared/Toast';

// ─── Durum Çubuğu ─────────────────────────────────────────────────────────────
function StatusBar() {
  const { state } = useApp();
  const { offlineMode, preferences } = state;

  return (
    <div className="status-bar">
      {offlineMode && (
        <span className="badge badge-danger">⚡ ÇEVRİMDIŞI</span>
      )}
      {preferences.lowBandwidthMode && (
        <span className="badge badge-warning">🔋 PERFORMANS MODU</span>
      )}
      <span className="badge badge-muted">📅 GÜNCEL TAKVİM</span>
      <div className="status-bar-spacer" />
      <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-muted)' }}>
        🟢 GERÇEK ZAMANLI VERİ · {new Date().toLocaleTimeString('tr-TR')}
      </span>
    </div>
  );
}

// ─── İçerik Yönlendirici ──────────────────────────────────────────────────────
function PageContent() {
  const { state } = useApp();

  const pages: Record<string, React.ReactNode> = {
    home:       <HomeDashboard />,
    fixture:    <FixturePage />,
    settings:   <SettingsPanel />,
  };

  return (
    <Suspense fallback={
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '60vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '16px', animation: 'badge-pulse 1s infinite' }}>⚽</div>
          <div style={{ color: 'var(--text-muted)' }}>Yükleniyor...</div>
        </div>
      </div>
    }>
      <div key={state.activeTab} className="fade-in">
        {pages[state.activeTab] ?? <HomeDashboard />}
      </div>
    </Suspense>
  );
}

// ─── Ana Uygulama ─────────────────────────────────────────────────────────────
function AppInner() {
  const { state } = useApp();

  return (
    <div className="app-layout">
      {/* Navigasyon */}
      <Navbar />

      {/* Ana İçerik */}
      <main className="main-content" role="main">
        <StatusBar />
        <PageContent />
      </main>

      {/* Toast Bildirimleri */}
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
