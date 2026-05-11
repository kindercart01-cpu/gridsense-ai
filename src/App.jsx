import { useState, useEffect, useRef } from 'react';
import { fetchGoldPrice, startPricePolling, getActiveSession, isMarketOpen } from './services/goldDataService';
import { analyzeFromPrice } from './engine';
import HeroSection from './components/HeroSection';
import TradingViewChart from './components/TradingViewChart';
import IndicatorsPanel from './components/IndicatorsPanel';
import SignalEngine from './components/SignalEngine';
import MarketStructure from './components/MarketStructure';
import HeatmapPanel from './components/HeatmapPanel';
import SessionAnalysis from './components/SessionAnalysis';
import AlertsPanel from './components/AlertsPanel';
import GoldNews from './components/GoldNews';
import SentimentGauge from './components/SentimentGauge';
import DxyGeopolitical from './components/DxyGeopolitical';
import StrategyInsights from './components/StrategyInsights';

const NAV_ITEMS = [
  { id: 'hero', icon: '🏠', label: 'Overview' },
  { id: 'chart', icon: '📈', label: 'Chart' },
  { id: 'signals', icon: '🤖', label: 'Signals' },
  { id: 'indicators', icon: '📊', label: 'Indicators' },
  { id: 'structure', icon: '🏗️', label: 'Structure' },
  { id: 'heatmap', icon: '🔥', label: 'Heatmap' },
  { id: 'strategy', icon: '🎯', label: 'Strategy' },
  { id: 'dxy', icon: '🌐', label: 'DXY/Geo' },
  { id: 'sessions', icon: '🌍', label: 'Sessions' },
  { id: 'news', icon: '📰', label: 'News' },
  { id: 'alerts', icon: '🔔', label: 'Alerts' },
];

export default function App() {
  const [price, setPrice] = useState(null);
  const [prevPrice, setPrevPrice] = useState(null);
  const [session, setSession] = useState(getActiveSession());
  const [marketOpen, setMarketOpen] = useState(isMarketOpen());
  const [clock, setClock] = useState('');
  const [activeNav, setActiveNav] = useState('hero');
  const [loading, setLoading] = useState(true);

  // Start price polling
  useEffect(() => {
    startPricePolling();

    const fetchInitial = async () => {
      const p = await fetchGoldPrice();
      if (p) {
        setPrice(p);
        setPrevPrice(p);
        setLoading(false);
      } else {
        setTimeout(() => setLoading(false), 3000);
      }
    };
    fetchInitial();

    const interval = setInterval(async () => {
      const p = await fetchGoldPrice();
      if (p) {
        setPrice(prev => {
          if (prev) setPrevPrice(prev);
          return p;
        });
      }
      setSession(getActiveSession());
      setMarketOpen(isMarketOpen());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Clock
  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString('en-US', { hour12: false }));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  // Scroll spy
  const mainRef = useRef(null);
  useEffect(() => {
    const el = mainRef.current;
    if (!el) return;
    const handleScroll = () => {
      const sections = NAV_ITEMS.map(n => document.getElementById(n.id));
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && sections[i].getBoundingClientRect().top <= 120) {
          setActiveNav(NAV_ITEMS[i].id);
          break;
        }
      }
    };
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const analysis = analyzeFromPrice(price);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <div className="loading-text">Loading GridSense AI Gold...</div>
      </div>
    );
  }

  return (
    <div className="app-root">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo" onClick={() => scrollTo('hero')}>GS</div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              className={`sidebar-btn ${activeNav === item.id ? 'active' : ''}`}
              onClick={() => scrollTo(item.id)}
              title={item.label}
            >
              {item.icon}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Scrollable Content */}
      <main className="main-scroll" ref={mainRef}>
        {/* Navbar */}
        <nav className="navbar">
          <div className="navbar-left">
            <span className="navbar-title">GridSense AI Gold</span>
            <span className="live-badge">
              <span className="live-dot" />
              LIVE
            </span>
          </div>
          <div className="navbar-right">
            <span className="session-pill" style={{ color: session.color, background: `${session.color}15`, borderColor: `${session.color}30` }}>
              {session.name} Session
            </span>
            <span className="clock">{clock}</span>
          </div>
        </nav>

        {/* Sections */}
        <div className="sections">

          {/* 1. Hero — Live Price + Key Metrics */}
          <section id="hero">
            <HeroSection
              price={price}
              prevPrice={prevPrice}
              session={session}
              marketOpen={marketOpen}
              spread={analysis?.spread}
              volatility={analysis?.volatility}
              confidence={marketOpen ? 72 : 0}
              bias={marketOpen ? 'WAIT' : 'WAIT'}
            />
          </section>

          <div className="section-divider" />

          {/* 2. Chart — TradingView Live */}
          <section id="chart">
            <TradingViewChart timeframe="1H" />
          </section>

          <div className="section-divider" />

          {/* 3. AI Signal Engine */}
          <section id="signals">
            <SignalEngine price={price} session={session} />
          </section>

          <div className="section-divider" />

          {/* 4. Technical Indicators + Sentiment */}
          <section id="indicators">
            <div className="two-col">
              <IndicatorsPanel />
              <SentimentGauge session={session} />
            </div>
          </section>

          <div className="section-divider" />

          {/* 5. Market Structure — S/R, Zones, Levels */}
          <section id="structure">
            <MarketStructure price={price} session={session} />
          </section>

          <div className="section-divider" />

          {/* 6. Market Heatmap */}
          <section id="heatmap">
            <HeatmapPanel volatility={analysis?.volatility} session={session} />
          </section>

          <div className="section-divider" />

          {/* 7. Strategy Insights — Gold Scalping */}
          <section id="strategy">
            <StrategyInsights price={price} session={session} />
          </section>

          <div className="section-divider" />

          {/* 8. DXY & Geopolitical Impact */}
          <section id="dxy">
            <DxyGeopolitical />
          </section>

          <div className="section-divider" />

          {/* 9. Session Analysis */}
          <section id="sessions">
            <SessionAnalysis />
          </section>

          <div className="section-divider" />

          {/* 10. News + Alerts */}
          <section id="news">
            <div className="two-col">
              <GoldNews />
              <div id="alerts">
                <AlertsPanel />
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
