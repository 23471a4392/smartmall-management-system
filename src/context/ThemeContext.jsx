import React, { createContext, useContext, useEffect, useState } from 'react';
import { readStorageJSON, writeStorageJSON, readStorageString, writeStorageString } from '../utils/safeStorage';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = readStorageJSON('smartmall_dark_mode', null);
    return typeof saved === 'boolean' ? saved : true;
  });

  const [currency, setCurrency] = useState(() => {
    return readStorageString('smartmall_currency', 'USD') || 'USD';
  });

  useEffect(() => {
    writeStorageJSON('smartmall_dark_mode', darkMode);
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    writeStorageString('smartmall_currency', currency);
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
