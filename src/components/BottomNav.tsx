"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './BottomNav.module.css';

const BottomNav = () => {
  const pathname = usePathname();

  const navItems = [
    { label: 'Home', icon: '🏠', path: '/' },
    { label: 'Shop', icon: '💎', path: '/collections' },
    { label: 'Finder', icon: '✨', path: '/finder', special: true },
    { label: 'Wishlist', icon: '🌙', path: '/wishlist' },
    { label: 'Profile', icon: '👤', path: '/profile' },
  ];

  return (
    <nav className={styles.bottomNav}>
      {navItems.map((item) => {
        const isActive = pathname === item.path;
        
        if (item.special) {
          return (
            <Link key={item.path} href={item.path} className={styles.finderButton} aria-label={item.label}>
              <span className={styles.iconWrapper}>{item.icon}</span>
            </Link>
          );
        }

        return (
          <Link 
            key={item.path} 
            href={item.path} 
            className={`${styles.navItem} ${isActive ? styles.active : ''}`}
          >
            <span className={styles.iconWrapper}>{item.icon}</span>
            <span className={styles.navLabel}>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

export default BottomNav;
