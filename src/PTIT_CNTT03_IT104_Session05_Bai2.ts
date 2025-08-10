class student {
    public name: string;
    public age: number;
    public email: string;

    constructor(name: string, age: number, email: string) {
        this.name = name;
        this.age = age;
        this.email = email;
    }

    displayInfo(): string {
        return `Name: ${this.name}, Age: ${this.age}, Email: ${this.email}`;
    }
}


const students: student[] = [
    new student("Tran Khanh An", 20, "trankhanhan@gmail.com"),
    new student("Tran Huu Khang", 22, "tranhuukhang@gmail.com"),
    new student("Pham Lan Nhi", 21, "phamlannhi@gmail.com")
];

students.forEach(student => {
    console.log(student.displayInfo());
});
