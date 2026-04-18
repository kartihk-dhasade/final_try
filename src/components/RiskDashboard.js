'use client';
import { useWallet } from '@/context/WalletContext';
import RiskBadge from './RiskBadge';
import styles from './RiskDashboard.module.css';

export default function RiskDashboard() {
  const { riskSummary } = useWallet();
  if (!riskSummary) return null;

  const scoreColor = riskSummary.overallScore >= 80 ? 'var(--risk-low)' :
    riskSummary.overallScore >= 50 ? 'var(--risk-medium)' : 'var(--risk-high)';

  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (riskSummary.overallScore / 100) * circumference;

  return (
    <div className={styles.wrap}>
      <h2 className={styles.title}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        Security Overview
      </h2>

      <div className={styles.content}>
        <div className={styles.scoreSection}>
          <div className={styles.scoreCircle}>
            <svg width="128" height="128" viewBox="0 0 128 128">
              <circle cx="64" cy="64" r="54" fill="none" stroke="var(--bg-secondary)" strokeWidth="8"/>
              <circle cx="64" cy="64" r="54" fill="none" stroke={scoreColor} strokeWidth="8"
                strokeDasharray={circumference} strokeDashoffset={offset}
                strokeLinecap="round" transform="rotate(-90 64 64)"
                style={{ transition: 'stroke-dashoffset 1s ease' }}/>
            </svg>
            <div className={styles.scoreValue}>
              <span className={styles.scoreNum} style={{ color: scoreColor }}>{riskSummary.overallScore}</span>
              <span className={styles.scoreLabel}>Safety Score</span>
            </div>
          </div>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>{riskSummary.activeApprovals}</span>
            <span className={styles.statLabel}>Active Approvals</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum} style={{ color: 'var(--risk-high)' }}>{riskSummary.unlimitedApprovals}</span>
            <span className={styles.statLabel}>Unlimited Approvals</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum}>{riskSummary.interactedContracts}</span>
            <span className={styles.statLabel}>Contracts Used</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statNum} style={{ color: 'var(--risk-critical)' }}>{riskSummary.flaggedContracts}</span>
            <span className={styles.statLabel}>Flagged</span>
          </div>
        </div>
      </div>

      <div className={styles.approvals}>
        <h3 className={styles.subTitle}>Active Approvals</h3>
        {riskSummary.approvals.map((a, i) => (
          <div key={i} className={`${styles.approvalRow} glass-card`}>
            <div className={styles.approvalInfo}>
              <span className={styles.approvalToken}>{a.token}</span>
              <span className={styles.approvalSpender}>{a.spenderName}</span>
            </div>
            <div className={styles.approvalRight}>
              <span className={styles.approvalAmount}>{a.amount}</span>
              <RiskBadge level={a.risk} size="sm" />
            </div>
          </div>
        ))}
      </div>

      <div className={styles.recommendations}>
        <h3 className={styles.subTitle}>Recommendations</h3>
        {riskSummary.recommendations.map((r, i) => (
          <div key={i} className={`${styles.recItem} ${styles['rec_' + r.priority]}`}>
            <span className={styles.recDot}></span>
            <span>{r.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
