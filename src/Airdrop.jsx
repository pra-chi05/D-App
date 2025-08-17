import { useWallet, useConnection } from "@solana/wallet-adapter-react";
import { useState } from "react";
import { ShowBalance } from "./ShowBalance";

export function Airdrop(){
    const wallet=useWallet();
    const [amt, setAmt]=useState(0);
    const {connection}=useConnection();
    async function sendAirDropToUser(){
        await connection.requestAirdrop(wallet.publicKey, amt * 1e7);
        alert(`${amt} SOL airdroped !!! `);
    }

    return <div className="flex justify-center items-center h-screen w-screen ">
      <div className=" flex flex-col h-120 w-210 bg-gray-600 rounded-xl  justify-center mb-30 items-center">
        {wallet.connected && 
           <h1 className="text-xl text-amber-50">Public Address : {wallet.publicKey.toString()}</h1>
        }
        <ShowBalance />
        <input type="text" placeholder="Enter Amount in SOL" className="text-xl p-2 mt-18 text-amber-50 border-2 border-amber-50 rounded-lg bg-transparent focus:outline-none focus:border-yellow-400" onChange={(e)=>{setAmt(e.target.value)}}></input>
        <button className="mt-5 w-30 bg-purple-900 text-xl text-amber-50 p-4 rounded-2xl hover:bg-purple-800  hover:cursor-pointer" onClick={sendAirDropToUser}>Airdrop</button>
      </div>
    </div>
}