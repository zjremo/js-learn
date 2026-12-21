const http = require('http');

http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Hello world\n');
}).listen(8888, '0.0.0.0');

console.log('Server listen 0.0.0.0:8888');
