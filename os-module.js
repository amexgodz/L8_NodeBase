const os = require('os');
require('dotenv').config();

const getSystemInfo = () => ({
    platform: os.platform(),
    freeMem: (os.freemem() / 1024 ** 3).toFixed(2) + ' GB',
    homeDir: os.homedir(),
    username: os.userInfo().username
});

const checkMemory = () => os.totalmem() / 1024 ** 3 > 4;

const run = () => {
    if (process.env.MODE === 'admin') console.log(getSystemInfo());
    else console.log('Access Denied');
    console.log('Memory > 4GB:', checkMemory());
};

module.exports = { getSystemInfo, checkMemory, run };