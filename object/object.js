let a = 10;
let b = a;

b = 20;
console.log(a); // 10
console.log(b); // 20

const arr = [1, 2, 3];
arr.push(4); // legal
// arr = [5, 6]; // TypeError

console.log(typeof 123);
console.log(typeof 'hello');
console.log(typeof true);
console.log(typeof undefined);
console.log(typeof {}); // "object"
console.log(typeof []); // "object"
console.log(typeof null); // "object" 历史遗留问题
console.log(typeof (() => {})); // "function"

// array判断必须使用Array.isArray
console.log(Array.isArray([]));

// 判断null
const value = null;
console.log(value === null);

// 如何判断一个变量是普通对象但是不是数组
const obj = {
    a: 1,
    b: 2,
};
if (obj !== null && typeof obj === 'object' && !Array.isArray(obj))
    console.log('obj is an object but not array');

/* 工程代码和算法中，优先使用 === 和 !== */
const a1 = [1, 2];
const b1 = [1, 2];
console.log(a === b); // false

/* Object.assign() 将一个或多个源对象的可枚举自有属性复制到目标对象 */
const target = { a: 1 };
const source = { b: 2, c: 3 };

Object.assign(target, source);
console.log(target);

const obj1 = Object.assign({ a: 1 }, { b: 2 }, { c: 3 });
console.log(obj1);

// 注意Object.assign是浅拷贝，对于对象而言极易出错
// 下面是一个例子
const src = {
    name: 'Tom',
    config: {
        age: 20,
    },
};

const tar = Object.assign({}, src);
tar.name = 'Jerry';
tar.config.age = 30;
console.log(src.name);
console.log(src.config.age);

// 对象常用的拷贝方式 同样为浅拷贝
const copy = { ...tar };
console.log('copy:', copy);

console.log(Object.keys(src));
console.log(Object.values(src));
console.log(Object.entries(src));

for (const [key, value] of Object.entries(src)) {
    console.log(key, value);
}

const entries = [
    ['name', 'Tom'],
    ['age', 20],
    ['score', 90],
];

// Object.fromEntries 用entry来构造对象
const obj2 = Object.fromEntries(entries);
console.log(obj2);

const obj3 = {
    a: 1,
    b: 2,
    c: 3,
};

const result = Object.fromEntries(
    Object.entries(obj3).filter(([_, value]) => value > 1),
);
console.log(result);

// 判断对象自身是否具有某个属性
const obj4 = {
    name: 'Tom',
    __proto__: {
        age: 12,
    },
};

// Object 中的hasown是只会判断自己有无这个属性
// 不会去原型链找
console.log(Object.hasOwn(obj4, 'name')); // true
console.log(Object.hasOwn(obj4, 'age')); // false

// in的话会在自身找不到的情况下去原型链查找
console.log('age' in obj4); // true
console.log(Object.hasOwn(obj4, 'age')); // false

// 对象的属性访问
console.log(obj4.name);
console.log(obj4['name']);
