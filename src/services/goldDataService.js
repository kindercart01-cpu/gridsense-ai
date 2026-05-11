// GridSense AI — Real-time Gold Price Service
// Uses TradingView widget for live price + free API fallbacks

let currentGoldPrice = null;
let priceListeners = [];
let lastFetchTime = 0;
const FETCH_INTERVAL = 10000;

// Try multiple free APIs for gold price
async function fetchGoldPrice() {
  const now = Date.now();
  if (currentGoldPrice && now - lastFetchTime < FETCH_INTERVAL) {
    return currentGoldPrice;
  }

  const apis = [
    {
      // fawazahmed0 currency API — XAU base gives 1 XAU = X USD directly
      url: 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/xau.json',
      parse: (data) => {
        if (data?.xau?.usd) {
          return +data.xau.usd.toFixed(2);
        }
        return null;
      },
    },
    {
      // Fallback endpoint
      url: 'https://latest.currency-api.pages.dev/v1/currencies/xau.json',
      parse: (data) => {
        if (data?.xau?.usd) {
          return +data.xau.usd.toFixed(2);
        }
        return null;
      },
    },
  ];

  for (const api of apis) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(api.url, { signal: controller.signal });
      clearTimeout(timeout);
      if (res.ok) {
        const data = await res.json();
        const price = api.parse(data);
        if (price && price > 1000 && price < 15000) {
          currentGoldPrice = price;
          lastFetchTime = now;
          notifyListeners(price);
          return price;
        }
      }
    } catch (e) {
      // try next API
    }
  }

  return currentGoldPrice;
}

function notifyListeners(price) {
  priceListeners.forEach(fn => {
    try { fn(price); } catch (e) { /* silent */ }
  });
}

export function onPriceUpdate(listener) {
  priceListeners.push(listener);
  return () => { priceListeners = priceListeners.filter(l => l !== listener); };
}

export function getCurrentPrice() {
  return currentGoldPrice;
}

let pollInterval = null;
export function startPricePolling() {
  if (pollInterval) return;
  fetchGoldPrice();
  pollInterval = setInterval(fetchGoldPrice, FETCH_INTERVAL);
}

export function stopPricePolling() {
  if (pollInterval) { clearInterval(pollInterval); pollInterval = null; }
}

// Session detection
export function getActiveSession() {
  const hour = new Date().getUTCHours();
  const day = new Date().getUTCDay();
  const isWeekend = day === 0 || day === 6;

  if (isWeekend) return { name: 'Closed', color: '#64748b', volatility: 'None', active: false, hours: 'Weekend' };
  if (hour >= 0 && hour < 7) return { name: 'Asian', color: '#8b5cf6', volatility: 'Low', active: true, hours: '00:00 - 07:00 UTC' };
  if (hour >= 7 && hour < 12) return { name: 'London', color: '#3b82f6', volatility: 'High', active: true, hours: '07:00 - 12:00 UTC' };
  if (hour >= 12 && hour < 17) return { name: 'New York', color: '#f59e0b', volatility: 'Very High', active: true, hours: '12:00 - 17:00 UTC' };
  if (hour >= 17 && hour < 21) return { name: 'NY Close', color: '#06b6d4', volatility: 'Medium', active: true, hours: '17:00 - 21:00 UTC' };
  return { name: 'Off-Hours', color: '#64748b', volatility: 'Low', active: true, hours: '21:00 - 00:00 UTC' };
}

export function isMarketOpen() {
  const now = new Date();
  const day = now.getUTCDay();
  if (day === 0 || day === 6) return false;
  if (day === 5 && now.getUTCHours() >= 21) return false;
  return true;
}

export { fetchGoldPrice };
