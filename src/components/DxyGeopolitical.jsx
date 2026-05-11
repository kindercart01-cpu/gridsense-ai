import { useEffect, useRef } from 'react';

export default function DxyGeopolitical() {
  const dxyRef = useRef(null);

  useEffect(() => {
    if (!dxyRef.current) return;
    dxyRef.current.innerHTML = '';

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbol: 'TVC:DXY',
      width: '100%',
      height: '100%',
      locale: 'en',
      dateRange: '1D',
      colorTheme: 'dark',
      isTransparent: true,
      autosize: true,
      largeChartUrl: '',
    });

    const widget = document.createElement('div');
    widget.className = 'tradingview-widget-container__widget';
    widget.style.height = '100%';
    widget.style.width = '100%';

    dxyRef.current.appendChild(widget);
    dxyRef.current.appendChild(script);
  }, []);

  const geopoliticalFactors = [
    {
      icon: '🏛️',
      title: 'Federal Reserve Policy',
      impact: 'HIGH',
      direction: 'bearish',
      desc: 'Rate cut expectations weaken USD, driving gold higher. Monitor Fed minutes and dot plot closely.',
      goldEffect: 'Dovish Fed = Gold bullish. Rate cuts reduce opportunity cost of holding gold.',
    },
    {
      icon: '⚔️',
      title: 'Global Conflicts',
      impact: 'HIGH',
      direction: 'bullish',
      desc: 'Ongoing geopolitical tensions increase safe-haven demand for gold.',
      goldEffect: 'Escalation = Gold spikes. Gold acts as crisis hedge during uncertainty.',
    },
    {
      icon: '📉',
      title: 'US Dollar Index (DXY)',
      impact: 'HIGH',
      direction: 'inverse',
      desc: 'Gold has strong inverse correlation with USD. DXY weakness supports gold rally.',
      goldEffect: 'DXY down = Gold up. Watch 100 level as key DXY support.',
    },
    {
      icon: '🏦',
      title: 'Central Bank Buying',
      impact: 'MEDIUM',
      direction: 'bullish',
      desc: 'Central banks continue accumulating gold reserves at record pace.',
      goldEffect: 'Sustained buying pressure provides structural support floor for gold.',
    },
    {
      icon: '📊',
      title: 'Inflation Data',
      impact: 'HIGH',
      direction: 'mixed',
      desc: 'CPI/PPI releases directly influence Fed rate path and gold direction.',
      goldEffect: 'Hot inflation = initial gold dip (rate hike fear), then rally (inflation hedge).',
    },
    {
      icon: '🌍',
      title: 'De-dollarization Trend',
      impact: 'MEDIUM',
      direction: 'bullish',
      desc: 'BRICS nations reducing USD reserves in favor of gold and local currencies.',
      goldEffect: 'Long-term structural bullish for gold as reserve asset diversification accelerates.',
    },
  ];

  return (
    <div className="card">
      <div className="card-header">
        <h2><span className="icon">🌐</span> DXY & Geopolitical Gold Impact</h2>
        <span className="header-badge">Fundamental Analysis</span>
      </div>
      <div className="card-body">
        {/* DXY Mini Chart */}
        <div className="dxy-section">
          <div className="dxy-header">
            <span className="dxy-title">US Dollar Index (DXY)</span>
            <span className="dxy-subtitle">Inverse correlation with Gold</span>
          </div>
          <div className="dxy-chart-wrap" ref={dxyRef} />
          <div className="dxy-explainer">
            <span className="dxy-arrow">↕️</span>
            <span>When DXY falls, Gold typically rises. When DXY rises, Gold faces selling pressure.</span>
          </div>
        </div>

        {/* Geopolitical Risk Factors */}
        <div className="geo-grid">
          {geopoliticalFactors.map((factor, i) => (
            <div className="geo-item" key={i}>
              <div className="geo-item-header">
                <span className="geo-icon">{factor.icon}</span>
                <div className="geo-item-info">
                  <span className="geo-item-title">{factor.title}</span>
                  <span className={`geo-impact impact-${factor.impact.toLowerCase()}`}>{factor.impact}</span>
                </div>
              </div>
              <div className="geo-desc">{factor.desc}</div>
              <div className="geo-gold-effect">
                <span className="geo-gold-label">⚡ Gold Impact:</span>
                <span className="geo-gold-text">{factor.goldEffect}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
