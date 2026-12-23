const student = {
    name: 'Xiao Hong',
    age: 23,
    printStudent() {
        console.log(this.name, this.age);
    },
    __proto__: {
        printStudent2() {
            console.log(`printstudent2, name: ${this.name}, age: ${this.age}`);
        },
    },
};

console.log(student);
student.printStudent();
console.log(Object.hasOwn(student, 'printStudent'));
console.log(Object.hasOwn(student, 'printStudent2'));
console.log('printStudent2' in student);

class Professor {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    printProfessor() {
        console.log(this.name, this.age);
    }

    static printProfessor2() {
        console.log(
            `This is printProfessor2, name: ${this.name}, age: ${this.age}`,
        );
    }
}

const pro = new Professor('XiaoZhao', 59);
pro.printProfessor();
Professor.printProfessor2();
console.log(Object.hasOwn(pro, 'printProfessor')); // false
