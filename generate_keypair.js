// Script to generate RSA key pair for ticket signing
// Run this with Node.js: node generate_keypair.js

const crypto = require('crypto');

// Generate RSA key pair
const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: {
        type: 'spki',
        format: 'pem'
    },
    privateKeyEncoding: {
        type: 'pkcs8',
        format: 'pem'
    }
});

console.log('=== RSA KEY PAIR GENERATED ===\n');

console.log('PUBLIC KEY (paste this into your HTML file):');
console.log('```');
console.log(publicKey);
console.log('```\n');

console.log('PRIVATE KEY (use this as URL parameter):');
console.log('```');
console.log(privateKey);
console.log('```\n');

console.log('=== USAGE EXAMPLES ===');
console.log('1. URL with private key:');
console.log('   https://yoursite.github.io/?privateKey=' + encodeURIComponent(privateKey));
console.log('\n2. Hardcode the public key in your HTML file.');
console.log('\nSecurity Note: Keep the private key secure and only share it with authorized ticket generators!');