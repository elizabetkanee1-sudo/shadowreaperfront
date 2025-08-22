#!/bin/bash
echo"Setting up ShadowReaper, you sneaky bastard..."
pip install flask pycryptodome sqlite3 requests web3 bitcoinlib solana
npm install axios react react-dom
npm install -g create-react-app
echo"Creating zip file for your exclusive gift..."
zip -r shadowreaper.zip backend frontend smart_contract scripts config
echo"Done. Grab shadowreaper.zip and keep this shit between us."