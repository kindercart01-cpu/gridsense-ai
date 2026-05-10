export default function HeatmapPanel({ heatmap, onSelect }) {
  const getColor = (change) => {
    if (change > 0.3) return 'rgba(16, 185, 129, 0.25)';
    if (change > 0.05) return 'rgba(16, 185, 129, 0.12)';
    if (change < -0.3) return 'rgba(239, 68, 68, 0.25)';
    if (change < -0.05) return 'rgba(239, 68, 68, 0.12)';
    return 'rgba(100, 116, 139, 0.1)';
  };

  const getTextColor = (change) => {
    if (change > 0.05) return 'var(--green)';
    if (change < -0.05) return 'var(--red)';
    return 'var(--text-muted)';
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2><span className="icon">🗺️</span> Market Heatmap</h2>
      </div>
      <div className="card-body">
        <div className="heatmap-grid">
          {heatmap.map(h => (
            <div
              key={h.pair}
              className="heatmap-cell"
              style={{ background: getColor(h.change) }}
              onClick={() => onSelect(h.pair)}
            >
              <div className="pair-name" style={{ color: 'var(--text-primary)' }}>{h.pair}</div>
              <div className="pair-change" style={{ color: getTextColor(h.change) }}>
                {h.change > 0 ? '+' : ''}{h.change}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
