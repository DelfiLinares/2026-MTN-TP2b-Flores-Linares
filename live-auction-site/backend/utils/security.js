const crypto = require('crypto');

function generateUniqueId() {
    return crypto.randomBytes(16).toString('hex');
}

function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
    return { salt, hash };
}

function verifyPassword(password, hash, salt) {
    const verifyHash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
    return hash === verifyHash;
}

function anonymizeUserId(userId) {
    return generateUniqueId();
}

module.exports = {
    generateUniqueId,
    hashPassword,
    verifyPassword,
    anonymizeUserId
};