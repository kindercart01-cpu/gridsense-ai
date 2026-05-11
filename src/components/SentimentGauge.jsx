export default function SentimentGauge({ session }) {
  // Sentiment based on session and market conditions
  const sentimentMap = {
    'Asian': { score: 45, label: 'Neutral', color: 'var(--text-secondary)' },
    'London': { score: 62, label: 'Slightly Bullish', color: 'var(--green)' },
    'New York': { score: 55, label: 'Mixed', color: 'var(--gold)' },
    'NY Close': { score: 48, label: 'Neutral', color: 'var(--text-secondary)' },
    'Off-Hours': { score: 50, label: 'Neutral', color: 'var(--text-muted)' },
    'Closed': { score: 50, label: 'Market Closed', color: 'var(--text-muted)' },
  };

  const sentiment = sentimentMap[session?.name] || sentimentMap['Closed'];

  // Fear & Greed style
  const fearGreedLabel = sentiment.score > 70 ? 'Extreme Greed' : sentiment.score > 55 ? 'Greed' : sentiment.score > 45 ? 'Neutral' : sentiment.score > 30 ? 'Fear' : 'Extreme Fear';
  const fgColor = sentiment.score > 70 ? 'var(--green)' : sentiment.score > 55 ? 'var(--green)' : sentiment.score > 45 ? 'var(--gold)' : sentiment.score > 30 ? 'var(--red)' : 'var(--red)';

  return (
    <div className="card">
      <div className="card-header">
        <h2><span className="icon">🧠</span> Gold Sentiment & Fear/Greed</h2>
      </div>
      <div className="card-body" style={{ textAlign: 'center' }}>
        {/* Gauge visualization */}
        <div style={{ position: 'relative', width: '200px', height: '110px', margin: '0 auto 12px' }}>
          <svg viewBox="0 0 200 110" style={{ width: '100%', height: '100%' }}>
            {/* Background arc */}
            <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" strokeLinecap="round" />
            {/* Colored arc */}
            <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="url(#gaugeGrad)" strokeWidth="12" strokeLinecap="round"
              strokeDasharray={`${(sentiment.score / 100) * 251} 251`}
              style={{ transition: 'stroke-dasharray 1s ease' }}
            />
            <defs>
              <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--red)" />
                <stop offset="50%" stopColor="var(--gold)" />
                <stop offset="100%" stopColor="var(--green)" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="gauge-label" style={{ color: fgColor }}>{sentiment.score}</div>
        <div className="gauge-sublabel">{fearGreedLabel}</div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '16px', textAlign: 'center' }}>
          <div style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginBottom: '4px' }}>SENTIMENT</div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: sentiment.color }}>{sentiment.label}</div>
          </div>
          <div style={{ padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginBottom: '4px' }}>SESSION</div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: session?.color || '#fff' }}>{session?.name || '—'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
