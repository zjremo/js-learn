function printHello() {
    console.log('Hello world');
}

function executeFunc(func, timeout) {
    return new Promise((resolve) => {
        const timer = setTimeout(func, timeout);
        resolve('execute successfully');
    })
}

(async () => {
    await executeFunc(printHello, 4000);
    await executeFunc(printHello, 3000);
})();

(async () => {
    await executeFunc(printHello, 2000);
})();

console.log('hello, world');
