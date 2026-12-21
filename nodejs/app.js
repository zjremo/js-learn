const fs = require('fs').promises;

// 异步读取文件
// fs.readFile('data/example.txt', 'utf8', (err, data) => {
//     if (err) {
//         console.error('read file error:', err);
//         return;
//     }
//     console.log('file content:', data)
// });

// fs.readFile('data/example.txt', 'utf8')
//     .then(data => {
//         console.log('file content:', data);
//     })
//     .catch(err => {
//         console.error('read file error:', err);
//     });

async function readFile() {
    try {
        const data = await fs.readFile('data/example.txt', 'utf8');
        console.log('file content:', data);
    } catch (err) {
        console.error('read file error:', err);
    }
}

readFile();
console.log('read file request has been sent, go on executing other codes');
