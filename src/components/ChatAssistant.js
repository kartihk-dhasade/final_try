'use client';
import { useState, useRef, useEffect } from 'react';
import { MOCK_CHAT_RESPONSES } from '@/data/mockData';
import styles from './ChatAssistant.module.css';

const QUICK_ACTIONS = [
  { label: 'Explain my last transaction', key: 'transaction' },
  { label: 'Is this contract safe?', key: 'contract_safe' },
  { label: 'Check my approvals', key: 'approval' },
  { label: 'What can you help with?', key: 'fallback' },
];

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: MOCK_CHAT_RESPONSES.greeting, time: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    if (!text.trim()) return;
    const userMsg = { role: 'user', text: text.trim(), time: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    await new Promise(r => setTimeout(r, 800 + Math.random() * 1200));

    let response = MOCK_CHAT_RESPONSES.fallback;
    const lower = text.toLowerCase();
    if (lower.includes('transaction') || lower.includes('swap') || lower.includes('explain')) {
      response = MOCK_CHAT_RESPONSES.transaction;
    } else if (lower.includes('safe') || lower.includes('contract') || lower.includes('verify')) {
      response = lower.includes('unsafe') || lower.includes('scam') || lower.includes('suspicious')
        ? MOCK_CHAT_RESPONSES.contract_unsafe
        : MOCK_CHAT_RESPONSES.contract_safe;
    } else if (lower.includes('approv') || lower.includes('unlimited') || lower.includes('permission')) {
      response = MOCK_CHAT_RESPONSES.approval;
    }

    setMessages(prev => [...prev, { role: 'ai', text: response, time: new Date() }]);
    setIsTyping(false);
  };

  const handleQuickAction = (key) => {
    const action = QUICK_ACTIONS.find(a => a.key === key);
    if (action) sendMessage(action.label);
  };

  return (
    <>
      <button className={styles.fab} onClick={() => setIsOpen(!isOpen)} aria-label="Open AI Assistant">
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>
        )}
        {!isOpen && <span className={styles.fabPulse}></span>}
      </button>

      {isOpen && (
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <div className={styles.headerLeft}>
              <span className={styles.aiDot}></span>
              <div>
                <h3 className={styles.headerTitle}>WalletGuard AI</h3>
                <span className={styles.headerSub}>Always analyzing • Always protecting</span>
              </div>
            </div>
          </div>

          <div className={styles.messages}>
            {messages.map((msg, i) => (
              <div key={i} className={`${styles.message} ${styles[msg.role]}`}>
                {msg.role === 'ai' && <span className={styles.aiAvatar}>🤖</span>}
                <div className={styles.msgBubble}>
                  <p className={styles.msgText}>{msg.text}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className={`${styles.message} ${styles.ai}`}>
                <span className={styles.aiAvatar}>🤖</span>
                <div className={styles.msgBubble}>
                  <div className={styles.typing}>
                    <span></span><span></span><span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className={styles.quickActions}>
            {QUICK_ACTIONS.map(a => (
              <button key={a.key} className={styles.quickBtn} onClick={() => handleQuickAction(a.key)}>
                {a.label}
              </button>
            ))}
          </div>

          <div className={styles.inputWrap}>
            <input
              className={`input ${styles.chatInput}`}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
              placeholder="Ask about a transaction, contract, or risk..."
            />
            <button className={styles.sendBtn} onClick={() => sendMessage(input)} disabled={!input.trim()}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
