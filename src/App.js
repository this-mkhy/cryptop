import React, { useEffect, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';

import { Navbar, Homepage, Cryptocurrencies, CryptoDetails, News } from './components';
import './App.css';

const App = () => {
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem('crypto-theme') === 'dark' ? 'dark' : 'light'
  ));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('crypto-theme', theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0d121a' : '#f4f7fb');
  }, [theme]);

  return (
    <div className="app">
      <div className="navbar">
        <Navbar
          theme={theme}
          onToggleTheme={() => setTheme((currentTheme) => (
            currentTheme === 'dark' ? 'light' : 'dark'
          ))}
        />
      </div>

      <main className="main">
        <div className="routes">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/cryptocurrencies" element={<Cryptocurrencies />} />
            <Route path="/crypto/:coinId" element={<CryptoDetails />} />
            <Route path="/news" element={<News />} />
          </Routes>
        </div>

        <footer className="footer">
          <div className="footer-content">
            <Link className="footer-brand" to="/">Cryptop</Link>
            <p className="footer-description">Market data and news for the crypto curious.</p>
            <span className="footer-copyright">
              &copy; {new Date().getFullYear()} Cryptop
            </span>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;
