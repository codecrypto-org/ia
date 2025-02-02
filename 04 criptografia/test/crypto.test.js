const CryptoLib = require('../src/crypto');
const fs = require('fs').promises;
const path = require('path');

describe('CryptoLib', () => {
    let crypto;

    beforeEach(() => {
        crypto = new CryptoLib();
    });

    describe('Hash functions', () => {
        test('debe calcular SHA256 correctamente', () => {
            const result = crypto.sha256('test');
            expect(result).toHaveLength(64);
        });

        test('debe calcular Keccak256 correctamente', () => {
            const result = crypto.keccak256('test');
            expect(result.startsWith('0x')).toBeTruthy();
        });
    });

    describe('secp256k1', () => {
        test('debe generar par de claves válido', () => {
            const keys = crypto.generateSecp256k1KeyPair();
            expect(keys.privateKey).toBeDefined();
            expect(keys.publicKey).toBeDefined();
            expect(keys.address).toMatch(/^0x[0-9a-fA-F]{40}$/);
        });

        test('debe firmar y verificar correctamente', () => {
            const keys = crypto.generateSecp256k1KeyPair();
            const message = 'test message';
            const signature = crypto.signSecp256k1(message, keys.privateKey);
            const isValid = crypto.verifySecp256k1(message, signature, keys.publicKey);
            expect(isValid).toBeTruthy();
        });
    });

    describe('secp256r1', () => {
        test('debe generar par de claves válido', () => {
            const keys = crypto.generateSecp256r1KeyPair();
            expect(keys.privateKey).toBeDefined();
            expect(keys.publicKey).toBeDefined();
        });

        test('debe firmar y verificar correctamente', () => {
            const keys = crypto.generateSecp256r1KeyPair();
            const message = 'test message';
            const signature = crypto.signSecp256r1(message, keys.privateKey);
            const isValid = crypto.verifySecp256r1(message, signature, keys.publicKey);
            expect(isValid).toBeTruthy();
        });
    });
}); 