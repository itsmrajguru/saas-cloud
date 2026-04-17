const crypto = require('crypto');

const ALGORITHM = 'aes-256-cbc';
const SECRET_KEY = crypto.scryptSync(process.env.ENCRYPTION_KEY || 'default-secret', 'salt', 32); 

/* 
   this function takes raw data and turns it into scrambled eggs using AES-256. 
   it keeps the IV at the start of the buffer so we know how to unscramble it later 
*/
function encrypt(buffer) {
    // step 1: generate random iv — ensures same data looks different every time
    const iv = crypto.randomBytes(16); 
    
    // step 2: create cipher instance
    const cipher = crypto.createCipheriv(ALGORITHM, SECRET_KEY, iv);
    
    // step 3: perform encryption and glue everything together
    const encrypted = Buffer.concat([cipher.update(buffer), cipher.final()]);
    
    // final output: (16 bytes IV) + (encrypted data)
    return Buffer.concat([iv, encrypted]);
}

/* 
   the opposite of the above. it peels off the first 16 bytes to get the IV 
   and then cleans the data back to its original state 
*/
function decrypt(buffer) {
    // extracting iv by slicing first 16 bytes
    const iv = buffer.slice(0, 16);           
    const encryptedData = buffer.slice(16);   
    
    // step 1: initialize decipher — must match the algorithm and key used to encrypt
    const decipher = crypto.createDecipheriv(ALGORITHM, SECRET_KEY, iv);
    
    // step 2: return cleaned buffer
    return Buffer.concat([decipher.update(encryptedData), decipher.final()]);
}

module.exports = { encrypt, decrypt };
