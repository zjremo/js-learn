const set = new Set();
set.add(1);
set.add(2);
set.add(3);
set.add(4);
set.add(5);

console.log(set);
console.log(set.has(1)); // true
console.log(set.delete(1)); // true
set.clear();

// 初始化Set
const set2 = new Set([1, 2, 2, 3, 3]);
console.log(set2);

// 数组去重 得到去重后的数组
const arr16 = [1, 2, 2, 3, 3];
const result3 = [...new Set(arr16)];
console.log(result3);

const users = [
    { id: 1, name: 'Tom' },
    { id: 1, name: 'Jerry' },
    { id: 2, name: 'Jack' },
];
const seen = new Set();

const result4 = users.filter((user) => {
    if (seen.has(user.id)) {
        return false;
    }
    seen.add(user.id);
    return true;
});
console.log(result4);
