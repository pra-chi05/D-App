import React from 'react';
import './App.css'

import { Airdrop } from './Airdrop';
import { Navbar } from './Navbar';


export function App(){
    return (
        <div className='h-screen w-screen bg-gray-700 pt-5 justify-center items-center'>
          <Navbar />
          <Airdrop />
        </div>
    );
}

export default App;

