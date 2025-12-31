const bcrypt = require('bcrypt');

const hashPasswords = async (passwords) => {
    console.time('Bcrypt Time');
    const hashes = await Promise.all(passwords.map(p => bcrypt.hash(p, 10)));
    console.timeEnd('Bcrypt Time');
    return hashes;
};

module.exports = { hashPasswords };