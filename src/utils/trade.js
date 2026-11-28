const TRADE_CREDIT_KEY = "volt-trade-credit";

export function getTradeCredit() {
  const saved = window.localStorage.getItem(TRADE_CREDIT_KEY);
  if (!saved) return null;

  try {
    const credit = JSON.parse(saved);
    return Number.isFinite(credit.amount) && credit.amount > 0 ? credit : null;
  } catch {
    return null;
  }
}

export function saveTradeCredit(credit) {
  window.localStorage.setItem(TRADE_CREDIT_KEY, JSON.stringify(credit));
}

export function clearTradeCredit() {
  window.localStorage.removeItem(TRADE_CREDIT_KEY);
}
