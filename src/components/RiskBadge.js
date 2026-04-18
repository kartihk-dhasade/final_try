'use client';
import styles from './RiskBadge.module.css';

const RISK_CONFIG = {
  low: { label: 'Low Risk', icon: '✓', className: 'low' },
  medium: { label: 'Medium', icon: '⚠', className: 'medium' },
  high: { label: 'High Risk', icon: '⚠', className: 'high' },
  critical: { label: 'Critical', icon: '🚨', className: 'critical' },
};

export default function RiskBadge({ level, showLabel = true, size = 'md' }) {
  const config = RISK_CONFIG[level] || RISK_CONFIG.low;
  return (
    <span className={`badge badge-${config.className} ${styles.badge} ${styles[size]}`}>
      <span className={styles.icon}>{config.icon}</span>
      {showLabel && <span>{config.label}</span>}
    </span>
  );
}
