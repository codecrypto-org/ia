const { program } = require('commander');
const CryptoLib = require('./crypto');
const crypto = new CryptoLib();

program
    .version('1.0.0')
    .description('Herramienta criptográfica de línea de comandos');

// Comandos para hash
program
    .command('sha256 <input>')
    .description('Calcular SHA256 de un texto o archivo')
    .option('-f, --file', 'Input es un archivo')
    .action(async (input, options) => {
        try {
            if (options.file) {
                const hash = await crypto.sha256File(input);
                console.log('SHA256 del archivo:', hash);
            } else {
                console.log('SHA256 del texto:', crypto.sha256(input));
            }
        } catch (error) {
            console.error('Error:', error.message);
        }
    });

program
    .command('keccak256 <input>')
    .description('Calcular Keccak256 de un texto')
    .action((input) => {
        console.log('Keccak256:', crypto.keccak256(input));
    });

// Comandos para AES
program
    .command('aes-encrypt <inputFile> <outputFile> <key>')
    .description('Encriptar un archivo usando AES')
    .action(async (inputFile, outputFile, key) => {
        try {
            await crypto.encryptFileAES(inputFile, outputFile, key);
            console.log('Archivo encriptado exitosamente');
        } catch (error) {
            console.error('Error:', error.message);
        }
    });

program
    .command('aes-decrypt <inputFile> <outputFile> <key>')
    .description('Desencriptar un archivo usando AES')
    .action(async (inputFile, outputFile, key) => {
        try {
            await crypto.decryptFileAES(inputFile, outputFile, key);
            console.log('Archivo desencriptado exitosamente');
        } catch (error) {
            console.error('Error:', error.message);
        }
    });

// Comandos para secp256k1
program
    .command('secp256k1-generate')
    .description('Generar par de claves secp256k1')
    .action(() => {
        const keys = crypto.generateSecp256k1KeyPair();
        console.log('Clave privada:', keys.privateKey);
        console.log('Clave pública:', keys.publicKey.toString('hex'));
        console.log('Dirección Ethereum:', keys.address);
    });

program
    .command('secp256k1-sign <message> <privateKey>')
    .description('Firmar un mensaje usando secp256k1')
    .action((message, privateKey) => {
        const signature = crypto.signSecp256k1(message, privateKey);
        console.log('Firma:', signature);
    });

program
    .command('secp256k1-verify <message> <signature> <publicKey>')
    .description('Verificar una firma usando secp256k1')
    .action((message, signature, publicKey) => {
        const isValid = crypto.verifySecp256k1(message, signature, publicKey);
        console.log('Firma válida:', isValid);
    });

// Comandos para secp256r1
program
    .command('secp256r1-generate')
    .description('Generar par de claves secp256r1')
    .action(() => {
        const keys = crypto.generateSecp256r1KeyPair();
        console.log('Clave privada:', keys.privateKey);
        console.log('Clave pública:', keys.publicKey);
    });
program
    .command('secp256r1-sign <message> <privateKey>')
    .description('Firmar un mensaje usando secp256r1')
    .action((message, privateKey) => {
        const signature = crypto.signSecp256r1(message, privateKey);
        console.log('Firma:', signature);
    });

program
    .command('secp256r1-verify <message> <signature> <publicKey>')
    .description('Verificar una firma usando secp256r1')
    .action((message, signature, publicKey) => {
        const isValid = crypto.verifySecp256r1(message, signature, publicKey);
        console.log('Firma válida:', isValid);
    });

    
// Comandos para RSA
program
    .command('ersa-generat')
    .description('Generar par de claves RSA')
    .option('-b, --bits <bits>', 'Tamaño de la clave en bits', '2048')
    .action(async (options) => {
        try {
            const keys = await crypto.generateRSAKeyPair(parseInt(options.bits));
            console.log('Clave pública RSA:', keys.publicKey);
            console.log('Clave privada RSA:', keys.privateKey);
        } catch (error) {
            console.error('Error:', error.message);
        }
    });

program.parse(process.argv); 