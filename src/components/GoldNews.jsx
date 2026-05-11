import { useEffect, useRef } from 'react';

export default function GoldNews() {
  const timelineRef = useRef(null);

  useEffect(() => {
    if (!timelineRef.current) return;
    timelineRef.current.innerHTML = '';

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-timeline.js';
    script.type = 'text/javascript';
    script.async = true;
    script.innerHTML = JSON.stringify({
      feedMode: 'symbol',
      symbol: 'OANDA:XAUUSD',
      isTransparent: true,
      displayMode: 'regular',
      width: '100%',
      height: '100%',
      colorTheme: 'dark',
      locale: 'en',
    });

    const widget = document.createElement('div');
    widget.className = 'tradingview-widget-container__widget';
    widget.style.height = '100%';
    widget.style.width = '100%';

    timelineRef.current.appendChild(widget);
    timelineRef.current.appendChild(script);
  }, []);

  return (
    <div className="card">
      <div className="card-header">
        <h2><span className="icon">📰</span> Gold News & Economic Events</h2>
      </div>
      <div style={{ height: '400px', padding: '0 8px 8px' }}>
        <div ref={timelineRef} style={{ height: '100%', width: '100%' }} />
      </div>
    </div>
  );
}
