const buf = Buffer.alloc(256);
const len = buf.write('www.runoob.com');

console.log('write bytes: ' + len);
console.log(buf.toString('utf8', 0, len));

const buf2 = Buffer.from([0x1, 0x2, 0x3, 0x4, 0x5]);
const json = JSON.stringify(buf2);

console.log(json);

const copy = JSON.parse(json, (key, value) => {
    return value && value.type === 'Buffer' ? Buffer.from(value.data) : value;
});

console.log(copy);
