import { useState, useEffect, useCallback, useRef } from 'react';
import { generateDashboardData, getActiveSession, PAIRS, TIMEFRAMES, PAIR_META, analyzeMarket } from './engine';
import TradingViewChart from './components/TradingViewChart';
import SignalTable from './components/SignalTable';
import AlertsPanel from './components/AlertsPanel';
import HeatmapPanel from './components/HeatmapPanel';
import StatsBar from './components/StatsBar';
import AnalyticsPanel from './components/AnalyticsPanel';
import RiskRewardCalc from './components/RiskRewardCalc';
import SignalMeter from './components/SignalMeter';
import PopupNotification from './components/PopupNotification';
import GoldStrategy from './components/GoldStrategy';

export default function App() {
  const [activePair, setActivePair] = useState('XAUUSD');
  const [activeTF, setActiveTF] = useState('1H');
  const [data, setData] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [popup, setPopup] = useState(null);
  const [clock, setClock] = useState('');
  const prevAlertsCount = useRef(0);

  const refreshData = useCallback(() => {
    const d = generateDashboardData(activePair);
    setData(d);

    // Accumulate alerts (keep last 20)
    setAlerts(prev => {
      const newAlerts = d.alerts.filter(a => !prev.find(p => p.title === a.title));
      const merged = [...newAlerts, ...prev].slice(0, 20);
      // Show popup for high-confidence new alerts
      if (newAlerts.length > 0 && newAlerts[0].confidence >= 85) {
        setPopup(newAlerts[0]);
        // Play alert sound
        try {
          const ctx = new (window.AudioContext || window.webkitAudioContext)();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.frequency.value = 880;
          osc.type = 'sine';
          gain.gain.value = 0.08;
          osc.start();
          osc.stop(ctx.currentTime + 0.15);
        } catch (e) { /* silent fail */ }
        // Browser notification
        if (Notification.permission === 'granted') {
          new Notification('GridSense AI Alert', {
            body: newAlerts[0].title + ' — ' + newAlerts[0].detail,
            icon: '/vite.svg',
          });
        }
      }
      return merged;
    });
  }, [activePair]);

  useEffect(() => {
    refreshData();
    const interval = setInterval(refreshData, 5000);
    return () => clearInterval(interval);
  }, [refreshData]);

  useEffect(() => {
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
    // Clock
    const tick = () => setClock(new Date().toLocaleTimeString('en-US', { hour12: false }));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  if (!data) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: 'var(--accent-blue)' }}>Loading GridSense AI...</div>;

  const session = getActiveSession();
  const activeAnalysis = data.activeSignals.find(s => s.tf === activeTF) || data.activeSignals[0];
  const bestSignal = data.allSignals.reduce((best, s) => s.confidence > best.confidence ? s : best, data.allSignals[0]);

  return (
    <div className="app-layout">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-brand">
          <div className="logo-icon">GS</div>
          <h1>GridSense AI</h1>
          <span className="badge">LIVE</span>
        </div>
        <div className="navbar-center">
          {PAIRS.map(p => (
            <button key={p} className={`nav-pair-btn ${activePair === p ? 'active' : ''}`} onClick={() => setActivePair(p)}>{p}</button>
          ))}
        </div>
        <div className="navbar-right">
          <div className="live-indicator">
            <span className="live-dot"></span>
            <span>{session.name} Session</span>
          </div>
          <span className="clock">{clock}</span>
        </div>
      </nav>

      {/* Main Content */}
      <div className="main-content">
        <div className="left-panel">
          {/* Mobile Pair Selector — visible only on mobile */}
          <div className="mobile-pair-selector">
            {PAIRS.map(p => (
              <button key={p} className={`nav-pair-btn ${activePair === p ? 'active' : ''}`} onClick={() => setActivePair(p)}>{p}</button>
            ))}
          </div>

          {/* Stats Bar */}
          <StatsBar analysis={activeAnalysis} session={session} />

          {/* TradingView Chart */}
          <TradingViewChart pair={activePair} />

          {/* Timeframe Tabs + Signal Table */}
          <div className="card">
            <div className="card-header">
              <h2><span className="icon">📊</span> Multi-Timeframe Analysis — {activePair}</h2>
            </div>
            <div className="card-body">
              <div className="tf-tabs">
                {TIMEFRAMES.map(tf => (
                  <button key={tf} className={`tf-tab ${activeTF === tf ? 'active' : ''}`} onClick={() => setActiveTF(tf)}>{tf}</button>
                ))}
                <button className={`tf-tab ${activeTF === 'ALL' ? 'active' : ''}`} onClick={() => setActiveTF('ALL')}>ALL</button>
              </div>
              <SignalTable signals={activeTF === 'ALL' ? data.activeSignals : data.activeSignals.filter(s => s.tf === activeTF)} />
            </div>
          </div>

          {/* Gold Strategy */}
          {activePair === 'XAUUSD' && <GoldStrategy analysis={activeAnalysis} session={session} />}
        </div>

        <div className="right-panel">
          {/* AI Analytics */}
          <AnalyticsPanel analysis={activeAnalysis} />

          {/* Signal Meter */}
          <SignalMeter analysis={activeAnalysis} />

          {/* Heatmap */}
          <HeatmapPanel heatmap={data.heatmap} onSelect={setActivePair} />

          {/* Risk/Reward Calculator */}
          <RiskRewardCalc analysis={activeAnalysis} />

          {/* Alerts */}
          <AlertsPanel alerts={alerts} />
        </div>
      </div>

      {/* Popup Notification */}
      {popup && <PopupNotification alert={popup} onClose={() => setPopup(null)} />}
    </div>
  );
}
