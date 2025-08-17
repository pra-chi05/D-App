// main.jsx
import { StrictMode, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
import { clusterApiUrl } from '@solana/web3.js';
import { PhantomWalletAdapter } from '@solana/wallet-adapter-phantom';
import { BackpackWalletAdapter } from '@solana/wallet-adapter-backpack';

import App from './App.jsx';
import { Airdrop } from './Airdrop.jsx';
import { TransactionPage } from './TransactionPage.jsx';
import { TokenPage } from './TokenPage.jsx';

// Default styles for wallet buttons
import '@solana/wallet-adapter-react-ui/styles.css';

// 1. Choose network
const network = WalletAdapterNetwork.Devnet;

// 2. Set endpoint
const endpoint = clusterApiUrl(network);

// 3. Memoize wallets
const wallets = [
  new PhantomWalletAdapter(),
  new BackpackWalletAdapter(),
];

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ConnectionProvider endpoint={`https://solana-devnet.g.alchemy.com/v2/${import.meta.env.VITE_API_KEY}`}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <div className='h-screen w-screen bg-gray-700 pt-5 justify-center items-center'>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<App />} />
              <Route path="/airdrop" element={<Airdrop />} />
              <Route path="/transaction" element={<TransactionPage />} />
              <Route path="/token" element={<TokenPage />} />
            </Routes>
          </BrowserRouter>
          </div>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  </StrictMode>
);

