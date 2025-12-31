const { fetchData } = require('./fetch-module');
const { sortStrings } = require('./sort-module');
const { createFolder, createFile } = require('./fs-module');
const path = require('path');

async function init() {
    const res = await fetchData('https://jsonplaceholder.typicode.com/users');
    
    if (res.data.length > 0) {
        const names = sortStrings(res.data.map(u => u.name));
        const emails = res.data.map(u => u.email);

        createFolder('users');
        createFile(path.join('users', 'names.txt'), names.join('\n'));
        createFile(path.join('users', 'emails.txt'), emails.join('\n'));
        
        console.log('Данные успешно сохранены в папку users');
    } else {
        console.error('Ошибка:', res.error);
    }
}

init();