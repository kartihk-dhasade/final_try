import './globals.css';

export const metadata = {
  title: 'WalletGuard AI — Smart Wallet Assistant',
  description: 'AI-powered wallet assistant that helps you understand transactions, assess risks, and make informed Web3 decisions.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
