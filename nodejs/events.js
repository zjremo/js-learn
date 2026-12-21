const events = require('events');
const eventEmitter = new events.EventEmitter();

const connectHandler = function connected() {
    console.log('connect successfully');
    eventEmitter.emit('data_received');
}

eventEmitter.on('connection', connectHandler);
eventEmitter.on('data_received', function() {
    console.log('data received successfuly!');
})

eventEmitter.on('init', () => {
    console.log('Initialization event occurred')
})

eventEmitter.emit('init');
eventEmitter.emit('connection');
console.log('program processed over...')

