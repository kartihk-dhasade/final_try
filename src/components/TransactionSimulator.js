'use client';
import { useState } from 'react';
import { MOCK_SIMULATION, MOCK_SIMULATION_RISKY } from '@/data/mockData';
import RiskBadge from './RiskBadge';
import styles from './TransactionSimulator.module.css';

const SAMPLE_TX = `{
  "to": "0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D",
  "value": "0.5",
  "data": "0x7ff36ab5000000..."
}`;

const SAMPLE_RISKY_TX = `{
  "to": "0xUNKNOWN_CONTRACT",
  "value": "0",
  "data": "0x095ea7b3ffffffff..."
}`;

export default function TransactionSimulator() {
  const [txData, setTxData] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const simulate = async () => {
    if (!txData.trim()) return;
    setLoading(true);
    setResult(null);
    await new Promise(r => setTimeout(r, 1500));

    const isRisky = txData.toLowerCase().includes('unknown') ||
      txData.toLowerCase().includes('ffffffff') ||
      txData.toLowerCase().includes('approve');
    setResult(isRisky ? MOCK_SIMULATION_RISKY : MOCK_SIMULATION);
    setLoading(false);
  };

  return (
    <div className={styles.wrap}>
      <h2 className={styles.title}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
        Transaction Simulator
      </h2>
      <p className={styles.subtitle}>Paste raw transaction data to preview what will happen before you sign</p>

      <div className={styles.inputArea}>
        <textarea
          className={`input input-mono ${styles.textarea}`}
          value={txData}
          onChange={e => setTxData(e.target.value)}
          placeholder='Paste transaction JSON here...'
          rows={6}
        />
        <div className={styles.sampleBtns}>
          <button className="btn btn-secondary btn-sm" onClick={() => setTxData(SAMPLE_TX)}>
            Load Safe Sample
          </button>
          <button className="btn btn-danger btn-sm" onClick={() => setTxData(SAMPLE_RISKY_TX)}>
            Load Risky Sample
          </button>
        </div>
        <button className="btn btn-primary" onClick={simulate} disabled={loading || !txData.trim()}>
          {loading ? <><span className="spinner"></span> Simulating...</> : '⚡ Simulate Transaction'}
        </button>
      </div>

      {result && (
        <div className={`${styles.result} animate-slide`}>
          <div className={styles.resultHeader}>
            <h3>Simulation Result</h3>
            <RiskBadge level={result.riskLevel} size="lg" />
          </div>

          <div className={styles.changes}>
            <h4>Balance Changes</h4>
            {result.balanceChanges.map((bc, i) => (
              <div key={i} className={`${styles.changeRow} ${styles[bc.direction]}`}>
                <span className={styles.changeToken}>{bc.token}</span>
                <span className={styles.changeAmount}>{bc.change}</span>
              </div>
            ))}
          </div>

          <div className={styles.gasInfo}>
            <div className={styles.gasItem}>
              <span className={styles.gasLabel}>Gas Estimate</span>
              <span className={styles.gasValue}>{result.gasEstimate}</span>
            </div>
            <div className={styles.gasItem}>
              <span className={styles.gasLabel}>Cost (USD)</span>
              <span className={styles.gasValue}>{result.gasCostUSD}</span>
            </div>
          </div>

          {result.warnings.length > 0 && (
            <div className={styles.warnings}>
              <h4>⚠️ Warnings</h4>
              {result.warnings.map((w, i) => (
                <div key={i} className={styles.warningItem}>🚨 {w}</div>
              ))}
            </div>
          )}

          <div className={styles.explanation}>
            <h4>🤖 AI Analysis</h4>
            <p>{result.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
}
