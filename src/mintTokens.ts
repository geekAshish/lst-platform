
// mint more token?
import {mintTo} from "@solana/spl-token"
import { Connection, Keypair, PublicKey } from "@solana/web3.js";
import { PRIVATE_KEY, TOKEN_MINT_ADDRESS } from "./address";
import bs58 from 'bs58'

// if this rpc doesn't work, use different one, helius also privide rpc 
const connection = new Connection("https://api.mianet-beta.solana.com");

function fromBase58ToKeypair(base58PrivateKey: string): Keypair {
    try {
        const privateKeyBuffer = bs58.decode(base58PrivateKey)
        return Keypair.fromSecretKey(privateKeyBuffer)
    } catch(error) {
        throw new Error("Invalid bas58 private key")
    }
}

const keypair = fromBase58ToKeypair(PRIVATE_KEY)

export const mintTokens = async (fromAddress: string, amount: number) => {
    await mintTo(connection, keypair, TOKEN_MINT_ADDRESS, new PublicKey(fromAddress), keypair, amount)
}

export const burnTokens = async (fromAddress: string, toAddress: string, amount: number) => {
    console.log("Burning tokens");
}

export const sendNativeTokens = async (fromAddress: string, toAddress: string, amount: number) => {
    console.log("Sending native tokens");
}