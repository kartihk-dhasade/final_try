'use client';
import { createContext, useContext, useState, useCallback } from 'react';
import { MOCK_ADDRESS, MOCK_BALANCE, MOCK_TRANSACTIONS, MOCK_RISK_SUMMARY } from '@/data/mockData';

const WalletContext = createContext(null);

export function WalletProvider({ children }) {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState('');
  const [balance, setBalance] = useState('0');
  const [chainId, setChainId] = useState(1);
  const [transactions, setTransactions] = useState([]);
  const [riskSummary, setRiskSummary] = useState(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const connect = useCallback(async () => {
    setIsConnecting(true);
    // Simulate connection delay
    await new Promise(r => setTimeout(r, 1200));

    if (typeof window !== 'undefined' && window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        setAddress(accounts[0]);
        setIsConnected(true);
        setBalance(MOCK_BALANCE);
        setTransactions(MOCK_TRANSACTIONS);
        setRiskSummary(MOCK_RISK_SUMMARY);
        setIsConnecting(false);
        return;
      } catch (e) {
        console.log('MetaMask denied, using mock data');
      }
    }

    // Fallback to mock data
    setAddress(MOCK_ADDRESS);
    setBalance(MOCK_BALANCE);
    setIsConnected(true);
    setTransactions(MOCK_TRANSACTIONS);
    setRiskSummary(MOCK_RISK_SUMMARY);
    setIsConnecting(false);
  }, []);

  const disconnect = useCallback(() => {
    setIsConnected(false);
    setAddress('');
    setBalance('0');
    setTransactions([]);
    setRiskSummary(null);
  }, []);

  const shortenAddress = (addr) => {
    if (!addr) return '';
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <WalletContext.Provider value={{
      isConnected, address, balance, chainId, transactions,
      riskSummary, isConnecting, connect, disconnect, shortenAddress
    }}>
      {children}
    </WalletContext.Provider>
  );
}

export const useWallet = () => {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error('useWallet must be used within WalletProvider');
  return ctx;
};
