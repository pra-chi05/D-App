import { useConnection, useWallet } from "@solana/wallet-adapter-react";
import { useState, useEffect } from "react";

export function ShowBalance() {
    const wallet = useWallet();
    const { connection } = useConnection();
    const [balance, setBalance] = useState(null);

    async function getUserBalance() {
        if (wallet.connected && wallet.publicKey) {
            const lamports = await connection.getBalance(wallet.publicKey);
            setBalance(lamports / 1e9); // Convert lamports → SOL
        }
    }

    // Run whenever wallet or connection changes
    useEffect(() => {
        getUserBalance();
    }, [wallet, connection]);

    return (
        <>
            {wallet.connected && (
                <div className="text-xl text-amber-50">
                    Balance : {balance !== null ? `${balance} SOL` : "Loading..."}
                </div>
            )}
        </>
    );
}
