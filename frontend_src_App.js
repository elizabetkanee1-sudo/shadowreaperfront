import React, { useState} from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [wallet, setWallet] = useState('');
  const [account, setAccount] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [amount, setAmount] = useState('');
  const [platform, setPlatform] = useState('ETH');

  const flash = async () => {
    try {
      let res;
      if (platform === 'ETH' || platform === 'BTC' || platform === 'SOL') {
        res = await axios.post('https://your-render-backend-url.onrender.com/flash', { wallet, amount, coin: platform });} else if (platform === 'BANK') {
        res = await axios.post('https://your-render-backend-url.onrender.com/fake_bank_transfer', { account, amount, recipient: 'John Doe' });} else if (platform === 'ZELLE') {
        res = await axios.post('https://your-render-backend-url.onrender.com/fake_zelle', { email, amount });} else if (platform === 'CASHAPP') {
        res = await axios.post('https://your-render-backend-url.onrender.com/fake_cashapp', { username, amount });} else if (platform === 'PAYPAL') {
        res = await axios.post('https://your-render-backend-url.onrender.com/fake_paypal', { email, amount });}      alert(`Fake TXID:${res.data.txid}`);} catch (e) {
      alert('Error flashing funds. Fix your shit and try again.');}  };

  return (
    <div className="App">
      <h1>ShadowReaper Money Generator</h1>
      <input type="text" placeholder="Crypto Wallet Address" value={wallet} onChange={(e) => setWallet(e.target.value)} />
      <input type="text" placeholder="Bank Account Number" value={account} onChange={(e) => setAccount(e.target.value)} />
      <input type="text" placeholder="Email (Zelle/PayPal)" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="text" placeholder="CashApp Username" value={username} onChange={(e) => setUsername(e.target.value)} />
      <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
      <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
        <option value="ETH">Ethereum</option>
        <option value="BTC">Bitcoin</option>
        <option value="SOL">Solana</option>
        <option value="BANK">Bank Transfer</option>
        <option value="ZELLE">Zelle</option>
        <option value="CASHAPP">CashApp</option>
        <option value="PAYPAL">PayPal</option>
      </select>
      <button onClick={flash}>Generate Fake Funds</button>
    </div>);}

export default App;