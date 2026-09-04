import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('smartmall_dark_mode');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem('smartmall_currency') || 'USD';
  });

  useEffect(() => {
    localStorage.setItem('smartmall_dark_mode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('smartmall_currency', currency);
  }, [currency]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  const currencyRates = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.78,
    INR: 83.50
  };

  const currencySymbols = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    INR: '₹'
  };

  const formatPrice = (usdAmount) => {
    if (usdAmount === null || usdAmount === undefined || isNaN(usdAmount)) return '$0.00';
    const rate = currencyRates[currency] || 1;
    const converted = Number(usdAmount) * rate;
    const sym = currencySymbols[currency] || '$';
    return `${sym}${converted.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`;
  };

  return (
    <ThemeContext.Provider
      value={{
        darkMode,
        toggleDarkMode,
        currency,
        setCurrency,
        formatPrice,
        currencySymbol: currencySymbols[currency] || '$'
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
