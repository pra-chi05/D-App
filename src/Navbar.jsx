import {
    WalletModalProvider,
    WalletDisconnectButton,
    WalletMultiButton
} from '@solana/wallet-adapter-react-ui';
import { Link } from "react-router-dom";

export function Navbar() {
    return (
        <div className="w-auto h-20 flex flex-row items-center bg-blue-400 rounded-3xl mx-5 px-6 shadow-md">
            {/* App Title */}
            <h1 className="text-white font-bold text-3xl">Sol Faucet</h1>

            {/* Navigation Links */}
            <div className="ml-12 flex space-x-6 text-lg font-medium">
                <Link to="/airdrop" className="text-white hover:text-yellow-200 transition">
                    Airdrop
                </Link>
                <Link to="/transaction" className="text-white hover:text-yellow-200 transition">
                    Transaction
                </Link>
                <Link to="/token" className="text-white hover:text-yellow-200 transition">
                    Create Token
                </Link>
            </div>

            {/* Wallet Buttons */}
            <div className="ml-auto flex space-x-3">
                <WalletMultiButton />
                <WalletDisconnectButton />
            </div>
        </div>
    );
}

