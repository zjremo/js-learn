const { Profiler } = require('react');

const a2 = 0 || 100; // 左边为false时，会返回右边
console.log(a2);

const a3 = 0 ?? 100;
console.log(a3); // 0

const b2 = null ?? 100; // 左边只有为null或undefined时才返回右边
console.log(b2); // 100

let a4;
console.log(a4); // undefined

const b3 = null;
console.log(b3); // null

const obj8 = {};
console.log(obj8.name); // undefined
const arr18 = [1, 2];
console.log(arr18[10]); // undefined
const map10 = new Map();
map10.set('name', undefined);
console.log(map10.get('name')); // undefined
console.log(map10.has('name')); // true

const user = {
    profile: {
        name: 'Tom',
    },
};

console.log(user.profile?.name);
