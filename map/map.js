const map = new Map();
map.set('name', 'Tom');
map.set('age', 20);

console.log(map.get('name'));
console.log(map.has('name'));
map.delete('name');
console.log(map);
map.clear(); // 清空整个map

// 获取map长度
console.log(map.size);

// map初始化，可以直接传入键值对数组
const map2 = new Map([
    ['name', 10],
    ['age', 20],
    ['score', 90],
]);
console.log(map2);

// 还可以由对象来触发
const obj5 = {
    name: 'Tom',
    age: 20,
};
const map3 = new Map(Object.entries(obj5));
console.log(map3);

// 还可以反过来利用map来构造对象
const obj6 = Object.fromEntries(map3);
console.log(obj6);

// map的遍历
const map4 = new Map([
    ['a', 1],
    ['b', 2],
    ['c', 3],
]);

for (const key of map4.keys()) {
    console.log(key);
}

for (const val of map4.values()) {
    console.log(val);
}

for (const [key, value] of map4.entries()) {
    console.log(key, value);
}

// 普通对象的键会对数字键进行字符串转换
const obj7 = {};
obj7[1] = 'number';
obj7['1'] = 'string';
console.log(obj7); // {"1": "string"}

const map5 = new Map();

map5.set('a', 1);
map5.set('b', 2);
map5.set('c', 3);

for (const [key, value] of map5) {
    console.log(key, value);
}

// 浅拷贝 Map构造函数
const map6 = new Map([
    ['a', 1],
    ['b', 2],
]);

const map7 = new Map(map6);
map7.set('c', 3);
console.log(map6.size);
console.log(map7.size);

const map8 = new Map([['user', { age: 20 }]]);
const map9 = new Map(map8);

const value2 = map9.get('user');
if (value2 !== undefined) {
    value2.age = 30;
}

console.log(map8.get('user')?.age); // 30

// 用于频率统计
const arr17 = [1, 2, 2, 3, 3, 3];
const countMap = new Map();
for (const num of arr17) {
    countMap.set(num, (countMap.get(num) ?? 0) + 1);
}
console.log(countMap);
