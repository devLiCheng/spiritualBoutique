"use client";

import React from 'react';
import styles from './Header.module.css';

import Link from 'next/link';

const Header = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className={styles.header}>
      <button 
        className={styles.iconButton} 
        aria-label="Menu"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {isOpen ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </>
          ) : (
            <>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </>
          )}
        </svg>
      </button>

      <div className={styles.logo}>JADE SANCTUARY</div>

      <div className={styles.navIcons}>
        <button className={styles.iconButton} aria-label="Search">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>
        <button className={styles.iconButton} aria-label="Shopping Bag">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 0 1-8 0"></path>
          </svg>
        </button>
      </div>

      {isOpen && (
        <div className={styles.drawer}>
          <nav className={styles.nav}>
            <Link href="/" onClick={() => setIsOpen(false)}>Home</Link>
            <Link href="/collections" onClick={() => setIsOpen(false)}>Shop Collections</Link>
            <Link href="/encyclopedia" onClick={() => setIsOpen(false)}>Material Wisdom</Link>
            <Link href="/about" onClick={() => setIsOpen(false)}>Our Story</Link>
            <Link href="/support" onClick={() => setIsOpen(false)}>Guidance Center</Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
