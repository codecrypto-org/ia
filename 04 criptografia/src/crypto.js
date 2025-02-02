const crypto = require('crypto');
const fs = require('fs');
const secp256k1 = require('secp256k1');
const elliptic = require('elliptic');
const keccak256 = require('keccak256');
const aesjs = require('aes-js');

class CryptoLib {
    constructor() {
        this.ec = new elliptic.ec('p256'); // Para secp256r1
    }

    // Funciones de Hash
    sha256(data) {
        return crypto.createHash('sha256').update(data).digest('hex');
    }

    sha256File(filePath) {
        return new Promise((resolve, reject) => {
            const hash = crypto.createHash('sha256');
            const stream = fs.createReadStream(filePath);
            
            stream.on('data', data => hash.update(data));
            stream.on('end', () => resolve(hash.digest('hex')));
            stream.on('error', error => reject(error));
        });
    }

    keccak256(data) {
        return `0x${keccak256(data).toString('hex')}`;
    }

    // AES
    async encryptFileAES(inputFile, outputFile, key) {
        const data = await fs.promises.readFile(inputFile);
        
        // Asegurarse de que la clave tenga 32 bytes (256 bits)
        const hash = crypto.createHash('sha256').update(key).digest();
        const aesCtr = new aesjs.ModeOfOperation.ctr(hash);
        
        const encryptedBytes = aesCtr.encrypt(data);
        await fs.promises.writeFile(outputFile, Buffer.from(encryptedBytes));
    }

    async decryptFileAES(inputFile, outputFile, key) {
        const encryptedData = await fs.promises.readFile(inputFile);
        
        const hash = crypto.createHash('sha256').update(key).digest();
        const aesCtr = new aesjs.ModeOfOperation.ctr(hash);
        
        const decryptedBytes = aesCtr.decrypt(encryptedData);
        await fs.promises.writeFile(outputFile, Buffer.from(decryptedBytes));
    }

    // secp256k1 (Ethereum style)
    generateSecp256k1KeyPair() {
        let privateKey;
        do {
            privateKey = crypto.randomBytes(32);
        } while (!secp256k1.privateKeyVerify(privateKey));

        const publicKey = secp256k1.publicKeyCreate(privateKey);
        return {
            privateKey: privateKey.toString('hex'),
            publicKey: Buffer.from(publicKey).toString('hex'),
            address: this.computeEthereumAddress(publicKey)
        };
    }

    computeEthereumAddress(publicKey) {
        const hash = keccak256(Buffer.from(publicKey));
        return '0x' + hash.slice(-20).toString('hex');
    }

    signSecp256k1(message, privateKeyHex) {
        const messageHash = keccak256(message);
        const privateKey = Buffer.from(privateKeyHex, 'hex');
        const signature = secp256k1.ecdsaSign(messageHash, privateKey);
        return Buffer.from(signature.signature).toString('hex');
    }

    verifySecp256k1(message, signature, publicKeyHex) {
        const messageHash = keccak256(message);
        const signatureBuffer = Buffer.from(signature, 'hex');
        const publicKey = Buffer.from(publicKeyHex, 'hex');
        return secp256k1.ecdsaVerify(signatureBuffer, messageHash, publicKey);
    }

    // secp256r1 (P-256)
    generateSecp256r1KeyPair() {
        const keyPair = this.ec.genKeyPair();
        return {
            privateKey: keyPair.getPrivate('hex'),
            publicKey: keyPair.getPublic('hex')
        };
    }

    signSecp256r1(message, privateKeyHex) {
        const keyPair = this.ec.keyFromPrivate(privateKeyHex);
        const messageHash = this.sha256(message);
        const signature = keyPair.sign(messageHash);
        return {
            r: signature.r.toString('hex'),
            s: signature.s.toString('hex')
        };
    }

    verifySecp256r1(message, signature, publicKeyHex) {
        const key = this.ec.keyFromPublic(publicKeyHex, 'hex');
        const messageHash = this.sha256(message);
        return key.verify(messageHash, signature);
    }

    // RSA
    generateRSAKeyPair(bits = 2048) {
        return new Promise((resolve, reject) => {
            crypto.generateKeyPair('rsa', {
                modulusLength: bits,
                publicKeyEncoding: {
                    type: 'spki',
                    format: 'pem'
                },
                privateKeyEncoding: {
                    type: 'pkcs8',
                    format: 'pem'
                }
            }, (err, publicKey, privateKey) => {
                if (err) reject(err);
                else resolve({ publicKey, privateKey });
            });
        });
    }

    encryptRSA(data, publicKey) {
        return crypto.publicEncrypt(
            publicKey,
            Buffer.from(data)
        ).toString('base64');
    }

    decryptRSA(encryptedData, privateKey) {
        return crypto.privateDecrypt(
            privateKey,
            Buffer.from(encryptedData, 'base64')
        ).toString();
    }
}

module.exports = CryptoLib; 