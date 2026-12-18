/*
 * 数组创建
 */
const arr1 = []; // 空数组
const arr2 = new Array(5); // 指定长度，元素为空槽
console.log(arr2[0]); // 不赋值就是undefined
const arr3 = new Array(5).fill(0); // 指定长度并初始化
console.log(arr3);
const arr4 = Array.from([1, 2, 3]); // 根据已有的数据创建
console.log(arr4);
const arr5 = Array.from({ length: 5 }, (_, idx) => idx);
console.log(arr5);

const arr6 = new Array(5);
console.log(arr6); // <5 empty items>

// 天坑，map()和forEach()等方法会跳过空槽
console.log(arr6.map((_) => 1));

const arr7 = [1, 2, 3];
arr7.push(4); // [1, 2, 3, 4]
console.log(arr7);
arr7.pop(); // 4
console.log(arr7);
arr7.unshift(0); // [0, 1, 2, 3]
console.log(arr7);
arr7.shift(); // 0
console.log(arr7);

// JavaScript的数组中unshift和shift开销较大，不建议用其模拟队列 一般配套head
const queue = [];
let head = 0;

queue.push(1);
queue.push(2);
queue.push(3);

while (head < queue.length) {
    const val = queue[head++];
    console.log(val);
}

/*
 * slice() 和 splice()
 * slice(): 截取数组，不修改原数组
 * splice(): 修改原数组，可以删除、插入与替换
 */
const arr8 = [1, 2, 3, 4, 5];
const sli = arr8.slice(1, 3);
const sli2 = arr8.slice(-3, -1);
console.log(sli);
console.log(sli2);
console.log(arr8);

const arr9 = [1, 2, 3, 4, 5];
// splice(start: number, deleteCount?: number): T[];
const removed = arr9.splice(1, 2);
console.log(removed); // [2, 3]
console.log(arr9); // [1, 4, 5]

const arr10 = [1, 2, 4];
arr10.splice(2, 0, 3);
console.log(arr10); // [1, 2, 3, 4]
arr10.splice(1, 1, 100);
console.log(arr10); // [1, 100, 3, 4]

// 结合map与reduce，map会返回一个新数组
const res2 = arr10.map((x) => x * 2);
console.log(res2);

const res3 = arr10.reduce(
    (previous, currentValue) => previous + currentValue,
    10,
);
console.log(res3);

// filter 过滤
const res4 = arr10.filter((x) => x % 2 === 0);
console.log(res4);

// find / findIndex / includes / indexOf
// find 元素或undefined
// findIndex 索引或-1
// includes Boolean
// indexOf 索引或-1
const arr11 = [10, 20, 30, 40];
console.log(arr11.find((x) => x > 20));
console.log(arr11.findIndex((x) => x > 20));
console.log(arr11.includes(20));
console.log(arr11.indexOf(30));

// sort 排序高频陷阱
const arr12 = [1, 10, 2, 20];
arr12.sort(); // 默认是按照字符串顺序排序
console.log(arr12); // [1, 10, 2, 20]

// 正确的做法是要接入一个comparator
arr12.sort((a, b) => a - b);
arr12.sort((a, b) => b - a);

// reverse / join / concat
arr12.reverse(); // 反转原数组
console.log(arr12);
arr12.join('-'); // 1-2-3
// concat: 合并数组，返回新数组
const res5 = [1, 2].concat([3, 4]);

// fill 填充数组 天坑：填充对象的话其实引用的是一个对象
const arr13 = new Array(5).fill(0);
arr13[0] = 2;
console.log(arr13);
const arr14 = new Array(3).fill({ value: 0 });
arr14[0].value = 100;
console.log(arr14);

// 正确做法是利用Array.from
const arr15 = Array.from({ length: 3 }, () => ({ value: 0 }));

// 创建一个二维的矩阵
const matrix = Array.from({ length: 3 }, () => new Array(3).fill(0));
const edges = [
    [0, 1],
    [1, 2],
    [2, 3],
];
for (const [v0, v1] of edges) {
    console.log(v0, v1);
}

for (const [i, [v0, v1]] of edges.entries()) {
    console.log(i, v0, v1);
}
