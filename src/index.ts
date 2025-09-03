require('dotenv').config();
import express from 'express';
import { burnTokens, mintTokens, sendNativeTokens } from './mintTokens';

const app = express();

const HELIUS_RESPONSE = {
    "nativeTransfers": [
        {
            amount: 10000000,
            fromUserAccount: "ATA account key",
            toUserAccount: "6t28G5haYHmKSxCaiMRMz2AErL13QmLyFLaDu1YikpXF"
        }
    ]
}

const VAULT = "6t28G5haYHmKSxCaiMRMz2AErL13QmLyFLaDu1YikpXF"

app.post('/helius', async(req, res) => {
    const incomingTxn = HELIUS_RESPONSE.nativeTransfers.find(x => x.toUserAccount === VAULT) // req.body.fromAddress;
    if (!incomingTxn) {
        res.json({ message: "processed" })
        return
    }

    const fromAddress = incomingTxn.fromUserAccount
    const toAddress = VAULT // req.body.toAddress;
    const amount = incomingTxn.amount // req.body.amount;
    const type = "received_native_sol";

    if (type === "received_native_sol") {
        await mintTokens(fromAddress, amount);
    } else {
        // What could go wrong here?
        await burnTokens(fromAddress, toAddress, amount);
        await sendNativeTokens(fromAddress, toAddress, amount);
    }

    res.send('Transaction successful');
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});