// GridSense AI — Market Analysis Engine
// Simulates institutional-grade analysis using technical indicators

const PAIRS = ['XAUUSD', 'EURUSD', 'GBPUSD', 'USDJPY', 'BTCUSD'];
const TIMEFRAMES = ['5M', '15M', '1H', '4H', '1D'];

const PAIR_META = {
  XAUUSD: { pip: 0.1, spread: [1.5, 3.5], volatility: 'high', base: 2340 },
  EURUSD: { pip: 0.0001, spread: [0.6, 1.8], volatility: 'medium', base: 1.0850 },
  GBPUSD: { pip: 0.0001, spread: [0.8, 2.2], volatility: 'medium', base: 1.2720 },
  USDJPY: { pip: 0.01, spread: [0.7, 1.5], volatility: 'medium', base: 155.80 },
  BTCUSD: { pip: 0.01, spread: [12, 45], volatility: 'extreme', base: 103500 },
};

function rand(min, max) { return Math.random() * (max - min) + min; }
function randInt(min, max) { return Math.floor(rand(min, max + 1)); }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

// Simulate price with random walk
function simulatePrice(base, volatility) {
  const volMap = { low: 0.0003, medium: 0.0006, high: 0.001, extreme: 0.003 };
  const change = (Math.random() - 0.5) * 2 * volMap[volatility] * base;
  return +(base + change).toFixed(base > 1000 ? 2 : base > 100 ? 3 : 5);
}

// Generate candle data for a pair
function generateCandles(pair, count = 100) {
  const meta = PAIR_META[pair];
  let price = meta.base;
  const candles = [];
  for (let i = 0; i < count; i++) {
    const open = price;
    const range = meta.base * (meta.volatility === 'extreme' ? 0.004 : meta.volatility === 'high' ? 0.002 : 0.001);
    const close = open + (Math.random() - 0.48) * range;
    const high = Math.max(open, close) + Math.random() * range * 0.5;
    const low = Math.min(open, close) - Math.random() * range * 0.5;
    const volume = randInt(500, 5000);
    candles.push({ open: +open.toFixed(5), high: +high.toFixed(5), low: +low.toFixed(5), close: +close.toFixed(5), volume });
    price = close;
  }
  return candles;
}

// Calculate RSI
function calcRSI(candles, period = 14) {
  if (candles.length < period + 1) return 50;
  let gains = 0, losses = 0;
  for (let i = candles.length - period; i < candles.length; i++) {
    const diff = candles[i].close - candles[i - 1].close;
    if (diff > 0) gains += diff; else losses -= diff;
  }
  const avgGain = gains / period;
  const avgLoss = losses / period;
  if (avgLoss === 0) return 100;
  const rs = avgGain / avgLoss;
  return +(100 - 100 / (1 + rs)).toFixed(1);
}

// Calculate simple EMA
function calcEMA(candles, period) {
  if (candles.length < period) return candles[candles.length - 1].close;
  const k = 2 / (period + 1);
  let ema = candles.slice(0, period).reduce((s, c) => s + c.close, 0) / period;
  for (let i = period; i < candles.length; i++) {
    ema = candles[i].close * k + ema * (1 - k);
  }
  return ema;
}

// Detect market structure
function detectStructure(candles) {
  if (candles.length < 20) return { bos: false, choch: false, trend: 'NEUTRAL' };
  const recent = candles.slice(-20);
  const highs = recent.map(c => c.high);
  const lows = recent.map(c => c.low);
  const hh = highs[highs.length - 1] > Math.max(...highs.slice(0, -3));
  const ll = lows[lows.length - 1] < Math.min(...lows.slice(0, -3));
  const hl = lows[lows.length - 1] > lows[lows.length - 5];

  let trend = 'NEUTRAL';
  if (hh && hl) trend = 'BULLISH';
  else if (ll && !hh) trend = 'BEARISH';

  return {
    bos: hh || ll,
    choch: (trend === 'BULLISH' && ll) || (trend === 'BEARISH' && hh),
    trend,
    higherHigh: hh,
    lowerLow: ll,
  };
}

// Detect liquidity zones
function detectLiquidity(candles) {
  if (candles.length < 30) return [];
  const zones = [];
  for (let i = 5; i < candles.length - 1; i++) {
    const prevHighs = candles.slice(i - 5, i).map(c => c.high);
    const isSwingHigh = candles[i].high >= Math.max(...prevHighs);
    if (isSwingHigh) {
      zones.push({ type: 'resistance', price: candles[i].high, swept: candles[candles.length - 1].high > candles[i].high });
    }
    const prevLows = candles.slice(i - 5, i).map(c => c.low);
    const isSwingLow = candles[i].low <= Math.min(...prevLows);
    if (isSwingLow) {
      zones.push({ type: 'support', price: candles[i].low, swept: candles[candles.length - 1].low < candles[i].low });
    }
  }
  return zones.slice(-6);
}

// Generate full analysis for a pair/timeframe
export function analyzeMarket(pair, tf) {
  const meta = PAIR_META[pair];
  const candles = generateCandles(pair, 100);
  const rsi = calcRSI(candles);
  const ema20 = calcEMA(candles, 20);
  const ema50 = calcEMA(candles, 50);
  const structure = detectStructure(candles);
  const liquidityZones = detectLiquidity(candles);
  const currentPrice = candles[candles.length - 1].close;

  const emaBullish = ema20 > ema50;
  const rsiOverbought = rsi > 70;
  const rsiOversold = rsi < 30;

  // Determine signal
  let signal = 'NEUTRAL';
  let confidence = randInt(40, 65);

  if (structure.trend === 'BULLISH' && emaBullish && !rsiOverbought) {
    signal = 'BUY';
    confidence = randInt(68, 94);
  } else if (structure.trend === 'BEARISH' && !emaBullish && !rsiOversold) {
    signal = 'SELL';
    confidence = randInt(65, 92);
  } else if (structure.bos) {
    signal = structure.trend === 'BULLISH' ? 'BUY' : 'SELL';
    confidence = randInt(58, 80);
  }

  // Entry / SL / TP calculations
  const pip = meta.pip;
  const atr = candles.slice(-14).reduce((s, c) => s + (c.high - c.low), 0) / 14;
  let entry = currentPrice;
  let sl, tp1, tp2, tp3;

  if (signal === 'BUY') {
    sl = +(entry - atr * 1.5).toFixed(5);
    tp1 = +(entry + atr * 1.2).toFixed(5);
    tp2 = +(entry + atr * 2.4).toFixed(5);
    tp3 = +(entry + atr * 3.6).toFixed(5);
  } else if (signal === 'SELL') {
    sl = +(entry + atr * 1.5).toFixed(5);
    tp1 = +(entry - atr * 1.2).toFixed(5);
    tp2 = +(entry - atr * 2.4).toFixed(5);
    tp3 = +(entry - atr * 3.6).toFixed(5);
  } else {
    sl = +(entry - atr * 1.0).toFixed(5);
    tp1 = +(entry + atr * 1.0).toFixed(5);
    tp2 = tp1;
    tp3 = tp1;
  }

  // Volatility & spread
  const spread = +rand(meta.spread[0], meta.spread[1]).toFixed(1);
  const volScore = rsi > 60 || rsi < 40 ? randInt(60, 95) : randInt(25, 55);

  // Grid detection
  const gridStrength = structure.bos ? randInt(60, 95) : randInt(20, 50);
  const breakoutProb = structure.bos ? randInt(55, 90) : randInt(15, 45);

  // Order block detection
  const orderBlock = structure.bos ? {
    type: signal === 'BUY' ? 'Bullish OB' : 'Bearish OB',
    zone: signal === 'BUY'
      ? [+(currentPrice - atr * 2).toFixed(5), +(currentPrice - atr * 1.2).toFixed(5)]
      : [+(currentPrice + atr * 1.2).toFixed(5), +(currentPrice + atr * 2).toFixed(5)],
    strength: randInt(60, 95),
  } : null;

  return {
    pair,
    tf,
    currentPrice,
    spread,
    rsi,
    ema20: +ema20.toFixed(5),
    ema50: +ema50.toFixed(5),
    trend: structure.trend,
    signal,
    confidence,
    entry: +entry.toFixed(5),
    sl,
    tp1,
    tp2,
    tp3,
    bos: structure.bos,
    choch: structure.choch,
    gridStrength,
    breakoutProb,
    volatility: volScore,
    liquidityZones,
    orderBlock,
    atr: +atr.toFixed(5),
    trendStrength: Math.abs(rsi - 50) * 2,
    marketStructure: structure.bos ? 'Break of Structure' : structure.choch ? 'Change of Character' : 'Ranging',
    smartMoney: orderBlock ? 'Institutional Activity' : 'Retail Flow',
    supplyDemand: liquidityZones.slice(-2).map(z => ({ ...z, price: +z.price.toFixed(5) })),
  };
}

// Generate full dashboard data
export function generateDashboardData(activePair) {
  const allSignals = [];
  PAIRS.forEach(pair => {
    TIMEFRAMES.forEach(tf => {
      allSignals.push(analyzeMarket(pair, tf));
    });
  });

  // Generate alerts
  const alerts = [];
  allSignals.forEach(s => {
    if (s.confidence >= 85) {
      alerts.push({
        id: Math.random().toString(36).substr(2, 9),
        type: s.signal === 'BUY' ? 'bullish' : s.signal === 'SELL' ? 'bearish' : 'info',
        title: `${s.signal} Signal — ${s.pair} ${s.tf}`,
        detail: `Confidence: ${s.confidence}% | Entry: ${s.entry}`,
        time: new Date().toLocaleTimeString(),
        confidence: s.confidence,
      });
    }
    if (s.bos) {
      alerts.push({
        id: Math.random().toString(36).substr(2, 9),
        type: s.trend === 'BULLISH' ? 'bullish' : 'bearish',
        title: `BOS Detected — ${s.pair} ${s.tf}`,
        detail: `${s.trend} structure break`,
        time: new Date().toLocaleTimeString(),
        confidence: s.gridStrength,
      });
    }
    if (s.gridStrength >= 75) {
      alerts.push({
        id: Math.random().toString(36).substr(2, 9),
        type: 'warning',
        title: `Grid Formation — ${s.pair} ${s.tf}`,
        detail: `Strength: ${s.gridStrength}%`,
        time: new Date().toLocaleTimeString(),
        confidence: s.gridStrength,
      });
    }
  });

  // Heatmap data
  const heatmap = PAIRS.map(pair => {
    const s = allSignals.find(a => a.pair === pair && a.tf === '1H');
    const changePct = +((s.currentPrice - PAIR_META[pair].base) / PAIR_META[pair].base * 100).toFixed(2);
    return { pair, change: changePct, signal: s.signal, trend: s.trend };
  });

  const active = allSignals.filter(s => s.pair === activePair);

  return { allSignals, alerts: alerts.slice(0, 12), heatmap, activeSignals: active };
}

// Session detection for gold strategy
export function getActiveSession() {
  const hour = new Date().getUTCHours();
  if (hour >= 0 && hour < 7) return { name: 'Asian', color: '#8b5cf6', volatility: 'Low' };
  if (hour >= 7 && hour < 12) return { name: 'London', color: '#3b82f6', volatility: 'High' };
  if (hour >= 12 && hour < 17) return { name: 'New York', color: '#f59e0b', volatility: 'Very High' };
  if (hour >= 17 && hour < 21) return { name: 'NY Close', color: '#06b6d4', volatility: 'Medium' };
  return { name: 'Off-Hours', color: '#64748b', volatility: 'Low' };
}

export { PAIRS, TIMEFRAMES, PAIR_META };
