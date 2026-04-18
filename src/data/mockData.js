export const MOCK_ADDRESS = '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD68';

export const MOCK_BALANCE = '2.4531';

export const MOCK_TRANSACTIONS = [
  {
    hash: '0xa1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2',
    from: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD68',
    to: '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D',
    value: '0.5',
    gasUsed: '152847',
    gasPrice: '25.3',
    timestamp: Date.now() / 1000 - 3600,
    type: 'swap',
    status: 'success',
    riskLevel: 'low',
    decoded: {
      method: 'swapExactETHForTokens',
      description: 'Swapped 0.5 ETH for USDC on Uniswap V2 Router',
      params: [
        { name: 'amountOutMin', value: '950.00 USDC' },
        { name: 'path', value: 'WETH → USDC' },
        { name: 'deadline', value: '30 minutes' }
      ]
    },
    aiExplanation: 'You swapped 0.5 ETH (~$950) for at least 950 USDC on Uniswap. The slippage tolerance was reasonable. This is a standard token swap with no unusual risk.'
  },
  {
    hash: '0xb2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3',
    from: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD68',
    to: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    value: '0',
    gasUsed: '65000',
    gasPrice: '22.1',
    timestamp: Date.now() / 1000 - 7200,
    type: 'approve',
    status: 'success',
    riskLevel: 'high',
    decoded: {
      method: 'approve',
      description: 'Approved UNLIMITED USDT spending for an unknown contract',
      params: [
        { name: 'spender', value: '0x3fC91A3afd70395Cd496C647d5a6CC9D4B2b7FAD' },
        { name: 'amount', value: 'UNLIMITED (115792089237316195423570985008687907853269984665640564039457584007913129639935)' }
      ]
    },
    aiExplanation: '⚠️ WARNING: You approved UNLIMITED spending of your USDT tokens. This means the approved contract can transfer ALL your USDT at any time. Consider setting a specific spending limit instead.'
  },
  {
    hash: '0xc3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4',
    from: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD68',
    to: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
    value: '0',
    gasUsed: '52000',
    gasPrice: '20.5',
    timestamp: Date.now() / 1000 - 18000,
    type: 'transfer',
    status: 'success',
    riskLevel: 'low',
    decoded: {
      method: 'transfer',
      description: 'Sent 200 USDC to a known address',
      params: [
        { name: 'to', value: '0x1234...5678' },
        { name: 'amount', value: '200.00 USDC' }
      ]
    },
    aiExplanation: 'You sent 200 USDC to another wallet address. This is a standard ERC-20 token transfer. The recipient address has previous transaction history.'
  },
  {
    hash: '0xd4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5',
    from: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD68',
    to: '0x00000000000000ADc04C56Bf30aC9d3c0aAF14dC',
    value: '1.2',
    gasUsed: '250000',
    gasPrice: '30.0',
    timestamp: Date.now() / 1000 - 86400,
    type: 'nft',
    status: 'success',
    riskLevel: 'medium',
    decoded: {
      method: 'fulfillOrder',
      description: 'Purchased NFT on OpenSea (Seaport)',
      params: [
        { name: 'collection', value: 'Bored Ape Yacht Club' },
        { name: 'tokenId', value: '#8374' },
        { name: 'price', value: '1.2 ETH' }
      ]
    },
    aiExplanation: 'You purchased an NFT from the Bored Ape Yacht Club collection for 1.2 ETH via OpenSea\'s Seaport protocol. The collection is verified. Medium risk due to high value.'
  },
  {
    hash: '0xe5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6',
    from: '0xSCAM0000000000000000000000000000000SCAM',
    to: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD68',
    value: '0',
    gasUsed: '45000',
    gasPrice: '18.0',
    timestamp: Date.now() / 1000 - 172800,
    type: 'unknown',
    status: 'success',
    riskLevel: 'critical',
    decoded: {
      method: 'claim',
      description: 'Unknown contract attempted to execute a "claim" function',
      params: [
        { name: 'note', value: 'This contract is flagged as a known phishing contract' }
      ]
    },
    aiExplanation: '🚨 CRITICAL: This transaction interacted with a KNOWN PHISHING CONTRACT. The "claim" function is commonly used in airdrop scams. Never interact with contracts you didn\'t initiate. Revoke any approvals given to this address immediately.'
  },
  {
    hash: '0xf6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4e5f6a1',
    from: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD68',
    to: '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2',
    value: '0.8',
    gasUsed: '48000',
    gasPrice: '21.0',
    timestamp: Date.now() / 1000 - 259200,
    type: 'wrap',
    status: 'success',
    riskLevel: 'low',
    decoded: {
      method: 'deposit',
      description: 'Wrapped 0.8 ETH → WETH',
      params: [
        { name: 'amount', value: '0.8 ETH → 0.8 WETH' }
      ]
    },
    aiExplanation: 'You wrapped 0.8 ETH into WETH (Wrapped ETH). This is a standard operation needed for many DeFi protocols. WETH is fully backed 1:1 by ETH and can be unwrapped anytime. Low risk.'
  }
];

export const MOCK_RISK_SUMMARY = {
  overallScore: 72,
  level: 'medium',
  activeApprovals: 3,
  unlimitedApprovals: 1,
  interactedContracts: 14,
  flaggedContracts: 1,
  recommendations: [
    { priority: 'critical', text: 'Revoke unlimited USDT approval for contract 0x3fC9...7FAD' },
    { priority: 'high', text: 'Revoke approval for flagged phishing contract 0xSCAM...SCAM' },
    { priority: 'medium', text: 'Consider setting spending limits instead of unlimited approvals' },
    { priority: 'low', text: 'Enable transaction simulation before signing' }
  ],
  approvals: [
    { token: 'USDT', spender: '0x3fC91A...7FAD', spenderName: 'Uniswap Universal Router', amount: 'Unlimited', risk: 'high' },
    { token: 'USDC', spender: '0x68b346...2f4A', spenderName: 'Aave V3 Pool', amount: '5,000', risk: 'low' },
    { token: 'WETH', spender: '0x00000...14dC', spenderName: 'OpenSea Seaport', amount: '10', risk: 'low' }
  ]
};

export const MOCK_CHAT_RESPONSES = {
  greeting: "Hello! I'm WalletGuard AI, your Web3 transaction assistant. I can help you understand your transactions, check contract safety, and assess risks. What would you like to know?",
  transaction: "Based on my analysis, this transaction is a **token swap** on Uniswap V2. You're swapping 0.5 ETH for approximately 950 USDC. The slippage tolerance is set to 0.5%, which is reasonable. Gas cost is estimated at ~$5.80. **Risk Level: LOW** ✅",
  contract_safe: "I've analyzed contract `0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D` (Uniswap V2 Router):\n\n✅ **Verified on Etherscan**\n✅ **High transaction volume** (millions of txns)\n✅ **Audited by multiple firms**\n✅ **No known vulnerabilities**\n\nThis contract is **safe to interact with**.",
  contract_unsafe: "⚠️ I've analyzed this contract and found several red flags:\n\n🚨 **Not verified on Etherscan**\n🚨 **Created less than 24 hours ago**\n🚨 **Contains suspicious functions** (hidden mint, ownership transfer)\n🚨 **Flagged by GoPlus Security**\n\n**DO NOT interact with this contract.** It shows signs of being a honeypot or rug pull.",
  approval: "This transaction is requesting **UNLIMITED approval** for your USDT tokens. This means:\n\n⚠️ The approved contract can transfer **ALL** your USDT at any time\n⚠️ There's no expiration on this approval\n\n**Recommendation:** Set a specific spending limit (e.g., 1000 USDT) instead of unlimited approval. You can always increase it later.",
  fallback: "I can help you with:\n• **Explaining transactions** — paste a tx hash\n• **Checking contract safety** — paste a contract address\n• **Understanding approvals** — review your active token approvals\n• **Risk assessment** — analyze your wallet's risk profile\n\nWhat would you like to explore?"
};

export const MOCK_SIMULATION = {
  success: true,
  gasEstimate: '152,847',
  gasCostUSD: '$5.80',
  balanceChanges: [
    { token: 'ETH', change: '-0.5', direction: 'out' },
    { token: 'USDC', change: '+948.32', direction: 'in' }
  ],
  warnings: [],
  riskLevel: 'low',
  explanation: 'This transaction will swap 0.5 ETH for approximately 948.32 USDC via Uniswap V2. The estimated gas cost is $5.80. No security risks detected.'
};

export const MOCK_SIMULATION_RISKY = {
  success: true,
  gasEstimate: '65,000',
  gasCostUSD: '$2.10',
  balanceChanges: [
    { token: 'USDT', change: '-ALL (Unlimited Approval)', direction: 'out' }
  ],
  warnings: [
    'Unlimited token approval detected',
    'Spender contract is not verified',
    'Contract was created less than 7 days ago'
  ],
  riskLevel: 'critical',
  explanation: '🚨 DANGER: This transaction grants UNLIMITED spending approval for your USDT to an unverified contract. The contract was deployed recently and shows suspicious patterns. DO NOT sign this transaction.'
};

export const KNOWN_CONTRACTS = {
  '0x7a250d5630B4cF539739dF2C5dAcb4c659F2488D': { name: 'Uniswap V2 Router', verified: true, safe: true },
  '0xdAC17F958D2ee523a2206206994597C13D831ec7': { name: 'Tether USD (USDT)', verified: true, safe: true },
  '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48': { name: 'USD Coin (USDC)', verified: true, safe: true },
  '0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2': { name: 'Wrapped Ether (WETH)', verified: true, safe: true },
  '0x00000000000000ADc04C56Bf30aC9d3c0aAF14dC': { name: 'Seaport (OpenSea)', verified: true, safe: true },
  '0x3fC91A3afd70395Cd496C647d5a6CC9D4B2b7FAD': { name: 'Uniswap Universal Router', verified: true, safe: true },
};
