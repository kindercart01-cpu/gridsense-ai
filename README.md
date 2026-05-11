# GridSense AI Gold — XAU/USD Professional Trading Dashboard

> Real-time Gold (XAU/USD) trading dashboard with AI-powered signals, live TradingView charts, technical analysis, market structure tracking, and session intelligence.

## 🚀 Features

- **Live Gold Price** — Real-time XAU/USD price via currency API + TradingView ticker
- **Advanced Chart** — Full TradingView chart with multi-timeframe support (1m, 5m, 15m, 1H, 4H)
- **Technical Analysis** — Live RSI, MACD, EMA indicators via TradingView widget
- **AI Signal Engine** — Pre-calculated buy/sell setups with entry, SL, TP1, TP2, and R:R
- **Market Structure** — Trend direction, BOS, liquidity zones, order blocks, FVG tracking
- **Market Heatmap** — Bull/bear pressure, volume imbalance, momentum visualization
- **Session Analysis** — Asian/London/New York session tracking with volatility profiles
- **Gold Sentiment** — Fear & Greed style gauge with session-based sentiment
- **Economic News** — Live TradingView gold news feed
- **Alert System** — Browser notification support
- **Responsive Design** — Desktop, tablet, and mobile optimized
- **Premium Dark Theme** — Gold-accented glassmorphism design

## 📦 Tech Stack

- **React 19** + **Vite 8** — Fast development and build
- **TradingView Widgets** — Chart, Technical Analysis, Timeline, Ticker
- **fawazahmed0/currency-api** — Free real-time gold price data
- **Vanilla CSS** — Custom design system with CSS variables

## 🛠️ Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## 🌐 Deploy on Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

No environment variables required — all APIs used are free and public.

## 📁 Project Structure

```
src/
├── App.jsx                    # Main app with scrollable layout
├── engine.js                  # Gold analysis engine
├── main.jsx                   # Entry point
├── index.css                  # Complete design system
├── services/
│   └── goldDataService.js     # Real-time price fetching
└── components/
    ├── HeroSection.jsx        # Live price + session + metrics
    ├── GoldTicker.jsx         # TradingView real-time ticker
    ├── TradingViewChart.jsx   # Advanced chart widget
    ├── IndicatorsPanel.jsx    # Technical analysis widget
    ├── SignalEngine.jsx       # AI signal generation
    ├── MarketStructure.jsx    # Market structure analysis
    ├── HeatmapPanel.jsx       # Bull/bear heatmap
    ├── SessionAnalysis.jsx    # Session tracking
    ├── SentimentGauge.jsx     # Fear & greed gauge
    ├── GoldNews.jsx           # Economic news feed
    └── AlertsPanel.jsx        # Alert system
```

## 📊 Data Sources

| Feature | Source | Update Frequency |
|---------|--------|-----------------|
| Gold Price | fawazahmed0/currency-api | ~10s polling |
| Live Ticker | TradingView Single Quote | Real-time |
| Chart | TradingView Advanced Chart | Real-time |
| Technical Analysis | TradingView TA Widget | Real-time |
| News | TradingView Timeline | Real-time |

## ⚠️ Important Notes

- Gold market is closed on weekends (Saturday/Sunday)
- Price API provides daily rates; TradingView widgets show live intraday prices
- Signal setups are framework-based — always confirm with TradingView Technical Analysis widget
- This is an analysis tool, not financial advice
