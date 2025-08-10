class vehicle {
    constructor(name, year, company) {
        this.name = name;
        this._year = year;
        this._company = company;
    }
    get year() {
        return this._year;
    }
    set year(value) {
        this._year = value;
    }
    get company() {
        return this._company;
    }
    set company(value) {
        this._company = value;
    }
    printInfo() {
        return `Name: ${this.name}, Year: ${this._year}, Company: ${this._company}`;
    }
}
class car extends vehicle {
    constructor(name, year, company, id) {
        super(name, year, company);
        this.id = id;
    }
    printInfo() {
        return `Car ID: ${this.id}, Name: ${this.name}, Year: ${this.year}, Company: ${this.company}`;
    }
}
const car1 = new car("Toyota Camry", 2020, "Toyota Motor Corporation", 1);
const car2 = new car("Honda Accord", 2019, "Honda Motor Co., Ltd.", 2);
console.log(car1.printInfo());
console.log(car2.printInfo());
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session05_Bai4.js.map