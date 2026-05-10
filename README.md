# GridSense AI — Institutional Trading Analytics

> AI-powered forex and gold market analytics platform with real-time TradingView data, multi-timeframe analysis, smart grid detection, and institutional-grade signals.

![GridSense AI](https://img.shields.io/badge/GridSense-AI-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite)
![Vercel](https://img.shields.io/badge/Deployed-Vercel-000?style=flat-square&logo=vercel)

## 🔗 Live Demo

**https://gridsense-ai-alpha.vercel.app**

## Features

- **Live TradingView Charts** — Real-time candlestick charts with RSI & MACD
- **Multi-Timeframe Analysis** — 5M, 15M, 1H, 4H, Daily signals
- **AI Grid Detection** — Institutional order blocks, BOS/CHOCH, smart money tracking
- **Smart Alerts** — Browser notifications + sound alerts for high-probability setups
- **Gold Strategy Intelligence** — XAUUSD-specific scalp, breakout & reversal detection
- **Market Heatmap** — Live performance across all pairs
- **Risk/Reward Calculator** — Auto-populated from AI analysis
- **Signal Strength Meter** — Visual confidence display with breakout probability

## Supported Instruments

| Pair | Type |
|------|------|
| XAUUSD | Gold |
| EURUSD | Forex |
| GBPUSD | Forex |
| USDJPY | Forex |
| BTCUSD | Crypto |

## Tech Stack

- **Frontend**: React 19 + Vite 8
- **Charts**: TradingView Advanced Chart Widget
- **AI Engine**: Custom JavaScript technical analysis (RSI, EMA, market structure)
- **Styling**: Vanilla CSS with glassmorphism design system
- **Hosting**: Vercel (global CDN, HTTPS, auto-scaling)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Deploy to Vercel
vercel deploy --prod
```

## Project Structure

```
gridsense-ai/
├── src/
│   ├── components/
│   │   ├── AlertsPanel.jsx
│   │   ├── AnalyticsPanel.jsx
│   │   ├── GoldStrategy.jsx
│   │   ├── HeatmapPanel.jsx
│   │   ├── PopupNotification.jsx
│   │   ├── RiskRewardCalc.jsx
│   │   ├── SignalMeter.jsx
│   │   ├── SignalTable.jsx
│   │   ├── StatsBar.jsx
│   │   └── TradingViewChart.jsx
│   ├── App.jsx
│   ├── engine.js          # AI analysis engine
│   ├── index.css           # Design system
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Deployment

Deployed on **Vercel** with:
- ✅ Automatic HTTPS
- ✅ Global CDN (edge network)
- ✅ Zero-downtime deploys
- ✅ Mobile responsive (iPhone, iPad, Android, Desktop)

## Author

**Ritik Dixit** — [@kindercart01](mailto:kindercart01@gmail.com)

## License

MIT
