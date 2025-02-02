const CryptoLib = require('./crypto');
const fs = require('fs').promises;
const path = require('path');

async function runExamples() {
    const crypto = new CryptoLib();
    console.log('=== Ejemplos de uso de la biblioteca criptográfica ===\n');

    try {
        // 1. Ejemplo de Hash SHA256
        console.log('1. Hash SHA256:');
        const textoHash = 'Hola Mundo';
        console.log('Texto original:', textoHash);
        console.log('SHA256:', crypto.sha256(textoHash));
        console.log('\n-------------------\n');

        // 2. Ejemplo de Hash Keccak256
        console.log('2. Hash Keccak256:');
        console.log('Texto original:', textoHash);
        console.log('Keccak256:', crypto.keccak256(textoHash));
        console.log('\n-------------------\n');

        // 3. Ejemplo de AES
        console.log('3. Encriptación/Desencriptación AES:');
        // Crear archivo de prueba
        const testFile = path.join(__dirname, 'test.txt');
        const encryptedFile = path.join(__dirname, 'test.encrypted');
        const decryptedFile = path.join(__dirname, 'test.decrypted');
        
        await fs.writeFile(testFile, 'Este es un texto de prueba para encriptar');
        console.log('Archivo original creado:', testFile);
        
        // Encriptar
        await crypto.encryptFileAES(testFile, encryptedFile, 'mi-clave-secreta');
        console.log('Archivo encriptado creado:', encryptedFile);
        
        // Desencriptar
        await crypto.decryptFileAES(encryptedFile, decryptedFile, 'mi-clave-secreta');
        console.log('Archivo desencriptado creado:', decryptedFile);
        
        const contenidoOriginal = await fs.readFile(testFile, 'utf8');
        const contenidoDesencriptado = await fs.readFile(decryptedFile, 'utf8');
        console.log('Contenido original:', contenidoOriginal);
        console.log('Contenido desencriptado:', contenidoDesencriptado);
        console.log('\n-------------------\n');

        // 4. Ejemplo de secp256k1 (Ethereum)
        console.log('4. Generación de claves secp256k1 (Ethereum):');
        const keysK1 = crypto.generateSecp256k1KeyPair();
        console.log('Clave privada:', keysK1.privateKey);
        console.log('Clave pública:', keysK1.publicKey);
        console.log('Dirección Ethereum:', keysK1.address);
        
        // Ejemplo de firma
        const mensajeK1 = 'Mensaje para firmar con secp256k1';
        const firmaK1 = crypto.signSecp256k1(mensajeK1, keysK1.privateKey);
        console.log('Mensaje:', mensajeK1);
        console.log('Firma:', firmaK1);
        const verificacionK1 = crypto.verifySecp256k1(mensajeK1, firmaK1, keysK1.publicKey);
        console.log('Verificación:', verificacionK1);
        console.log('\n-------------------\n');

        // 5. Ejemplo de secp256r1
        console.log('5. Generación de claves secp256r1:');
        const keysR1 = crypto.generateSecp256r1KeyPair();
        console.log('Clave privada:', keysR1.privateKey);
        console.log('Clave pública:', keysR1.publicKey);
        
        // Ejemplo de firma
        const mensajeR1 = 'Mensaje para firmar con secp256r1';
        const firmaR1 = crypto.signSecp256r1(mensajeR1, keysR1.privateKey);
        console.log('Mensaje:', mensajeR1);
        console.log('Firma:', firmaR1);
        const verificacionR1 = crypto.verifySecp256r1(mensajeR1, firmaR1, keysR1.publicKey);
        console.log('Verificación:', verificacionR1);
        console.log('\n-------------------\n');

        // 6. Ejemplo de RSA
        console.log('6. Generación de claves RSA:');
        const keysRSA = await crypto.generateRSAKeyPair(2048);
        console.log('Clave pública RSA generada');
        console.log('Clave privada RSA generada');
        
        // Ejemplo de encriptación/desencriptación
        const mensajeRSA = 'Mensaje secreto para RSA';
        const encriptadoRSA = crypto.encryptRSA(mensajeRSA, keysRSA.publicKey);
        const desencriptadoRSA = crypto.decryptRSA(encriptadoRSA, keysRSA.privateKey);
        
        console.log('Mensaje original:', mensajeRSA);
        console.log('Mensaje encriptado:', encriptadoRSA);
        console.log('Mensaje desencriptado:', desencriptadoRSA);

        // Limpiar archivos de prueba
        await fs.unlink(testFile);
        await fs.unlink(encryptedFile);
        await fs.unlink(decryptedFile);

    } catch (error) {
        console.error('Error en los ejemplos:', error);
    }
}

// Ejecutar ejemplos
runExamples(); 