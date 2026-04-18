'use client';
import { WalletProvider, useWallet } from '@/context/WalletContext';
import WalletConnect from '@/components/WalletConnect';
import TransactionList from '@/components/TransactionList';
import RiskDashboard from '@/components/RiskDashboard';
import ChatAssistant from '@/components/ChatAssistant';
import TransactionSimulator from '@/components/TransactionSimulator';
import styles from './page.module.css';

function Dashboard() {
  const { isConnected } = useWallet();

  return (
    <div className={styles.page}>
      {/* Ambient background effects */}
      <div className={styles.bgOrb1}></div>
      <div className={styles.bgOrb2}></div>

      <nav className={styles.nav}>
        <div className={`container ${styles.navInner}`}>
          <div className={styles.logo}>
            <span className={styles.logoIcon}>🛡️</span>
            <span className={styles.logoText}>WalletGuard<span className={styles.logoAi}>AI</span></span>
          </div>
          <WalletConnect />
        </div>
      </nav>

      {!isConnected ? (
        <section className={styles.hero}>
          <div className={`container ${styles.heroInner}`}>
            <div className={styles.heroBadge}>🔒 AI-Powered Web3 Security</div>
            <h1 className={styles.heroTitle}>
              Understand Every<br />
              <span className={styles.gradient}>Transaction</span> You Sign
            </h1>
            <p className={styles.heroDesc}>
              WalletGuard AI explains your wallet transactions in plain English, detects risks,
              and helps you make informed decisions before interacting with smart contracts.
            </p>
            <div className={styles.heroFeatures}>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>🔍</span>
                <div>
                  <h3>Transaction Decoder</h3>
                  <p>Understand what every transaction does in plain language</p>
                </div>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>🛡️</span>
                <div>
                  <h3>Risk Detection</h3>
                  <p>Identify suspicious contracts and malicious interactions</p>
                </div>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>🤖</span>
                <div>
                  <h3>AI Assistant</h3>
                  <p>Ask questions about any transaction or contract</p>
                </div>
              </div>
              <div className={styles.feature}>
                <span className={styles.featureIcon}>⚡</span>
                <div>
                  <h3>Tx Simulator</h3>
                  <p>Preview outcomes before signing any transaction</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <main className={`container ${styles.main}`}>
          <div className={styles.welcomeBar}>
            <h1 className={styles.welcomeTitle}>Dashboard</h1>
            <span className={styles.networkBadge}>
              <span className={styles.networkDot}></span>
              Ethereum Mainnet
            </span>
          </div>

          <div className={styles.layout}>
            <div className={styles.leftCol}>
              <TransactionList />
              <TransactionSimulator />
            </div>
            <div className={styles.rightCol}>
              <RiskDashboard />
            </div>
          </div>
        </main>
      )}

      <ChatAssistant />
    </div>
  );
}

export default function Home() {
  return (
    <WalletProvider>
      <Dashboard />
    </WalletProvider>
  );
}
