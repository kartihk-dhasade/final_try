'use client';
import { useState } from 'react';
import { useWallet } from '@/context/WalletContext';
import TransactionCard from './TransactionCard';
import styles from './TransactionList.module.css';

export default function TransactionList() {
  const { transactions } = useWallet();
  const [filter, setFilter] = useState('all');

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'swap', label: 'Swaps' },
    { key: 'approve', label: 'Approvals' },
    { key: 'transfer', label: 'Transfers' },
    { key: 'nft', label: 'NFTs' },
  ];

  const filtered = filter === 'all'
    ? transactions
    : transactions.filter(tx => tx.type === filter);

  return (
    <div className={styles.wrap}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
          Recent Transactions
        </h2>
        <div className={styles.filters}>
          {filters.map(f => (
            <button
              key={f.key}
              className={`${styles.filterBtn} ${filter === f.key ? styles.active : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.list}>
        {filtered.length === 0 ? (
          <div className={styles.empty}>No transactions found</div>
        ) : (
          filtered.map((tx, i) => (
            <div key={tx.hash} style={{ animationDelay: `${i * 0.08}s` }} className="animate-fade">
              <TransactionCard tx={tx} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
