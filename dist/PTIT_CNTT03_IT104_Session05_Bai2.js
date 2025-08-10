class student {
    constructor(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    displayInfo() {
        return `Name: ${this.name}, Age: ${this.age}, Email: ${this.email}`;
    }
}
const students = [
    new student("Tran Khanh An", 20, "trankhanhan@gmail.com"),
    new student("Tran Huu Khang", 22, "tranhuukhang@gmail.com"),
    new student("Pham Lan Nhi", 21, "phamlannhi@gmail.com")
];
students.forEach(student => {
    console.log(student.displayInfo());
});
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session05_Bai2.js.map