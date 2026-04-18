'use client';
import { useWallet } from '@/context/WalletContext';
import styles from './WalletConnect.module.css';

export default function WalletConnect() {
  const { isConnected, address, balance, isConnecting, connect, disconnect, shortenAddress } = useWallet();

  if (isConnecting) {
    return (
      <button className={`btn btn-primary ${styles.connectBtn}`} disabled>
        <span className="spinner"></span>
        Connecting...
      </button>
    );
  }

  if (isConnected) {
    return (
      <div className={styles.connected}>
        <div className={styles.accountInfo}>
          <div className={styles.balanceWrap}>
            <span className={styles.ethIcon}>◆</span>
            <span className={styles.balance}>{parseFloat(balance).toFixed(4)} ETH</span>
          </div>
          <div className={styles.addressWrap}>
            <span className={styles.dot}></span>
            <span className={styles.address}>{shortenAddress(address)}</span>
          </div>
        </div>
        <button className={`btn btn-secondary btn-sm ${styles.disconnectBtn}`} onClick={disconnect}>
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <button className={`btn btn-primary ${styles.connectBtn}`} onClick={connect}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="20" height="12" rx="2"/><path d="M22 10H18a2 2 0 000 4h4"/>
      </svg>
      Connect Wallet
    </button>
  );
}
