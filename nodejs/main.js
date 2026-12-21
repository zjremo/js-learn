import multiply, {add, applyOperation} from './math.js'
import {start} from './route.js'

console.log(add(1, 2));
console.log(multiply(3, 4));

console.log(applyOperation(5, 3, (x, y) => x + y));
console.log(applyOperation(5, 3, (x, y) => x * y));

start();
