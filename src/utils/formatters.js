// Currency, numbers, and dates formatters

export const CURRENCY_SYMBOLS = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£',
};

/**
 * Format currency amount with proper commas and currency symbol
 * Default INR Indian numbering system (Lakhs/Crores)
 */
export function formatCurrency(amount, currency = 'INR', showSign = false) {
  const num = Number(amount) || 0;
  const symbol = CURRENCY_SYMBOLS[currency] || '₹';
  const isNegative = num < 0;
  const absNum = Math.abs(num);

  let formattedNum = '';

  if (currency === 'INR') {
    // Format using Indian Numbering system (en-IN)
    formattedNum = absNum.toLocaleString('en-IN', {
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
    });
  } else {
    formattedNum = absNum.toLocaleString('en-US', {
      maximumFractionDigits: 0,
      minimumFractionDigits: 0,
    });
  }

  const signStr = showSign ? (num > 0 ? '+' : (isNegative ? '-' : '')) : (isNegative ? '-' : '');
  return `${signStr}${symbol}${formattedNum}`;
}

export function formatCompactNumber(amount, currency = 'INR') {
  const num = Number(amount) || 0;
  const symbol = CURRENCY_SYMBOLS[currency] || '₹';
  const abs = Math.abs(num);

  if (currency === 'INR') {
    if (abs >= 10000000) {
      return `${symbol}${(num / 10000000).toFixed(1)}Cr`;
    }
    if (abs >= 100000) {
      return `${symbol}${(num / 100000).toFixed(1)}L`;
    }
    if (abs >= 1000) {
      return `${symbol}${(num / 1000).toFixed(1)}k`;
    }
    return `${symbol}${num}`;
  }

  if (abs >= 1000000) {
    return `${symbol}${(num / 1000000).toFixed(1)}M`;
  }
  if (abs >= 1000) {
    return `${symbol}${(num / 1000).toFixed(1)}k`;
  }
  return `${symbol}${num}`;
}

export function formatDate(dateString, format = 'medium') {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;

  if (format === 'short') {
    return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
  }
  if (format === 'medium') {
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  if (format === 'long') {
    return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  }
  if (format === 'time') {
    return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  }
  return date.toISOString().split('T')[0];
}

export function getDaysRemainingInMonth(referenceDate = new Date()) {
  const now = new Date(referenceDate);
  const year = now.getFullYear();
  const month = now.getMonth();
  const lastDay = new Date(year, month + 1, 0).getDate();
  const currentDay = now.getDate();
  return Math.max(1, lastDay - currentDay + 1);
}

export function getMonthYearLabel(date = new Date()) {
  return date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
}
