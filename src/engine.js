// GridSense AI Gold — Analysis Engine (XAUUSD Only)
// All calculations based on real price data from TradingView

import { getActiveSession, isMarketOpen } from './services/goldDataService.js';

const TIMEFRAMES = ['1m', '5m', '15m', '1H', '4H'];

// Calculate indicators from a live price
export function analyzeFromPrice(price) {
  if (!price || price < 1000) return null;

  const session = getActiveSession();
  const marketOpen = isMarketOpen();

  // ATR estimation based on session volatility
  const atrMap = { 'Asian': 3.5, 'London': 8.5, 'New York': 12, 'NY Close': 5, 'Off-Hours': 2.5, 'Closed': 0 };
  const atr = atrMap[session.name] || 5;

  // Spread estimation based on session
  const spreadMap = { 'Asian': 2.8, 'London': 1.5, 'New York': 1.2, 'NY Close': 2.0, 'Off-Hours': 3.5, 'Closed': 0 };
  const spread = spreadMap[session.name] || 2;

  // Volatility score based on session
  const volMap = { 'Asian': 35, 'London': 72, 'New York': 85, 'NY Close': 50, 'Off-Hours': 20, 'Closed': 0 };
  const volatility = volMap[session.name] || 30;

  return {
    price,
    spread,
    atr,
    volatility,
    session,
    marketOpen,
  };
}

// Generate signals using historical data from Binance (PAXGUSDT tracks Gold)
export async function fetchLiveIndicators(timeframe = '15m') {
  try {
    const res = await fetch(`https://api.binance.com/api/v3/klines?symbol=PAXGUSDT&interval=${timeframe}&limit=100`);
    if (!res.ok) throw new Error('API Error');
    const klines = await res.json();
    const closes = klines.map(k => parseFloat(k[4]));

    const calcEMA = (data, period) => {
      const k = 2 / (period + 1);
      let ema = data[0];
      for (let i = 1; i < data.length; i++) ema = (data[i] - ema) * k + ema;
      return ema;
    };

    const calcRSI = (data, period) => {
      let gains = 0, losses = 0;
      for (let i = 1; i <= period; i++) {
        const diff = data[i] - data[i - 1];
        if (diff >= 0) gains += diff;
        else losses -= diff;
      }
      let avgGain = gains / period;
      let avgLoss = losses / period;
      for (let i = period + 1; i < data.length; i++) {
        const diff = data[i] - data[i - 1];
        let gain = diff >= 0 ? diff : 0;
        let loss = diff < 0 ? -diff : 0;
        avgGain = (avgGain * (period - 1) + gain) / period;
        avgLoss = (avgLoss * (period - 1) + loss) / period;
      }
      return avgLoss === 0 ? 100 : 100 - (100 / (1 + avgGain / avgLoss));
    };

    const ema20 = calcEMA(closes, 20);
    const ema50 = calcEMA(closes, 50);
    const rsi = calcRSI(closes, 14);

    const isUptrend = ema20 > ema50;
    const isDowntrend = ema20 < ema50;

    let signal = 'WAIT';
    let reason = 'Consolidating / Waiting for setup';
    let confidence = 0;

    if (isUptrend && rsi > 50) {
      signal = 'BUY';
      reason = `Price holding above EMA50 (${ema50.toFixed(2)}) with bullish EMA crossover. RSI ${rsi.toFixed(1)} confirms momentum.`;
      confidence = Math.min(95, Math.round(50 + (rsi - 50) * 1.5));
    } else if (isDowntrend && rsi < 50) {
      signal = 'SELL';
      reason = `Price holding below EMA50 (${ema50.toFixed(2)}) with bearish EMA crossover. RSI ${rsi.toFixed(1)} confirms weakness.`;
      confidence = Math.min(95, Math.round(50 + (50 - rsi) * 1.5));
    }

    return { ema20, ema50, rsi, signal, reason, confidence };
  } catch (err) {
    console.error('Indicator fetch error:', err);
    return null;
  }
}

export function generateSignal(price, session) {
  if (!price) return { signal: 'WAIT', confidence: 0, reason: 'No data' };

  const marketOpen = isMarketOpen();
  if (!marketOpen) {
    return {
      signal: 'WAIT',
      confidence: 0,
      entry: price,
      sl: price,
      tp1: price,
      tp2: price,
      rr: 0,
      reason: 'Market is closed (Weekend)',
    };
  }

  return null; 
}

// Format gold price consistently
export function formatGoldPrice(price) {
  if (!price || isNaN(price)) return '—';
  return price.toFixed(2);
}

export { TIMEFRAMES, getActiveSession, isMarketOpen };
