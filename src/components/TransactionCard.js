'use client';
import { useState } from 'react';
import RiskBadge from './RiskBadge';
import styles from './TransactionCard.module.css';

const TYPE_ICONS = {
  swap: '🔄', approve: '✅', transfer: '↗️', nft: '🖼️', wrap: '📦', unknown: '❓'
};

export default function TransactionCard({ tx }) {
  const [expanded, setExpanded] = useState(false);
  const timeAgo = getTimeAgo(tx.timestamp);

  return (
    <div className={`glass-card ${styles.card} ${expanded ? styles.expanded : ''}`} onClick={() => setExpanded(!expanded)}>
      <div className={styles.header}>
        <div className={styles.left}>
          <span className={styles.typeIcon}>{TYPE_ICONS[tx.type] || '📝'}</span>
          <div className={styles.info}>
            <span className={styles.method}>{tx.decoded?.method || 'Unknown'}</span>
            <span className={styles.desc}>{tx.decoded?.description}</span>
          </div>
        </div>
        <div className={styles.right}>
          <RiskBadge level={tx.riskLevel} size="sm" />
          {tx.value !== '0' && <span className={styles.value}>-{tx.value} ETH</span>}
          <span className={styles.time}>{timeAgo}</span>
        </div>
      </div>

      {expanded && (
        <div className={styles.details}>
          <div className={styles.detailSection}>
            <h4>Transaction Details</h4>
            <div className={styles.detailGrid}>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Hash</span>
                <span className={styles.detailValue + ' ' + styles.mono}>{tx.hash.slice(0, 18)}...</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>To</span>
                <span className={styles.detailValue + ' ' + styles.mono}>{tx.to.slice(0, 12)}...{tx.to.slice(-4)}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Gas Used</span>
                <span className={styles.detailValue}>{parseInt(tx.gasUsed).toLocaleString()}</span>
              </div>
              <div className={styles.detailItem}>
                <span className={styles.detailLabel}>Gas Price</span>
                <span className={styles.detailValue}>{tx.gasPrice} Gwei</span>
              </div>
            </div>
          </div>

          {tx.decoded?.params && (
            <div className={styles.detailSection}>
              <h4>Parameters</h4>
              <div className={styles.params}>
                {tx.decoded.params.map((p, i) => (
                  <div key={i} className={styles.param}>
                    <span className={styles.paramName}>{p.name}</span>
                    <span className={styles.paramValue}>{p.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tx.aiExplanation && (
            <div className={styles.detailSection}>
              <h4>🤖 AI Analysis</h4>
              <p className={styles.aiText}>{tx.aiExplanation}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function getTimeAgo(timestamp) {
  const seconds = Math.floor(Date.now() / 1000 - timestamp);
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}
