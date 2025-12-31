const fs = require('fs');
const path = require('path');

const createFolder = (dir) => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
};

const createFile = (filePath, content) => {
    fs.writeFileSync(filePath, content, 'utf8');
};

const cleanFile = (filePath) => {
    const data = fs.readFileSync(filePath, 'utf8');
    const cleaned = data.replace(/\d+/g, '').toLowerCase();
    fs.writeFileSync(filePath, cleaned);
};

const deleteFile = (filePath) => {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
};

module.exports = { createFolder, createFile, cleanFile, deleteFile };