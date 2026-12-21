import http from 'node:http';

export function start() {
    const onRequest = function(req, res) {
        const pathname = new URL(request.url, `http://${req.headers.host}`).pathname;
        console.log(`Request for ${pathname} received.`);
        res.writeHead(200, {"Content-Type" :"text/plain"});
        res.write('Hello World');
        res.end(); // over response
    }

    http.createServer(onRequest).listen(8888, '0.0.0.0');
    console.log('Server has started.');
}

