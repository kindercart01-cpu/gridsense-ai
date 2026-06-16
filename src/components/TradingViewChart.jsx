import { useEffect, useRef, memo, useState } from 'react';

const TF_MAP = { '1m': '1', '5m': '5', '15m': '15', '1H': '60', '4H': '240' };

function TradingViewChart({ timeframe = '1H' }) {
  const containerRef = useRef(null);
  const [activeTF, setActiveTF] = useState(timeframe);

  useEffect(() => {
    if (!containerRef.current) return;
    containerRef.current.innerHTML = '';

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol: 'OANDA:XAUUSD',
      interval: TF_MAP[activeTF] || '60',
      timezone: 'Etc/UTC',
      theme: 'dark',
      style: '0',
      locale: 'en',
      backgroundColor: 'rgba(6, 8, 13, 1)',
      gridColor: 'rgba(212, 175, 55, 0.03)',
      hide_top_toolbar: false,
      hide_legend: false,
      allow_symbol_change: false,
      save_image: true,
      calendar: false,
      hide_volume: false,
      studies: ['RSI@tv-basicstudies', 'MACD@tv-basicstudies', 'MAExp@tv-basicstudies'],
      support_host: 'https://www.tradingview.com',
    });

    const widget = document.createElement('div');
    widget.className = 'tradingview-widget-container__widget';
    widget.style.height = '100%';
    widget.style.width = '100%';

    containerRef.current.appendChild(widget);
    containerRef.current.appendChild(script);
  }, [activeTF]);

  return (
    <div className="card chart-section">
      <div className="card-header">
        <h2><span className="icon">📈</span> XAU/USD Advanced Chart</h2>
        <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
          TradingView • Live
        </span>
      </div>
      <div className="card-body" style={{ padding: '12px 16px' }}>
        <div className="tf-tabs">
          {Object.keys(TF_MAP).map(tf => (
            <button
              key={tf}
              className={`tf-tab ${activeTF === tf ? 'active' : ''}`}
              onClick={() => setActiveTF(tf)}
            >
              {tf}
            </button>
          ))}
        </div>
        <div className="chart-wrapper" ref={containerRef}
          style={{ height: '520px', width: '100%' }}
        />
      </div>
    </div>
  );
}

export default memo(TradingViewChart);
