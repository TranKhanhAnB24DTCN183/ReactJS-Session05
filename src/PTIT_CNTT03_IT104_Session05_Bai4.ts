class vehicle{
    public name: string;
    protected _year: number;
    private _company: string;

    constructor(name: string, year: number, company: string) {
        this.name = name;
        this._year = year;
        this._company = company;
    }

    get year(): number {
        return this._year;
    }
    set year(value: number) {
        this._year = value;
    }
    get company(): string {
        return this._company;
    }
    set company(value: string) {
        this._company = value;
    }

    printInfo(): string {
        return `Name: ${this.name}, Year: ${this._year}, Company: ${this._company}`;
    }
}

class car extends vehicle {
    public readonly id: number;
    constructor(name: string, year: number, company: string,id: number) {
        super(name, year, company);
        this.id = id;
    }
    printInfo(): string {
        return `Car ID: ${this.id}, Name: ${this.name}, Year: ${this.year}, Company: ${this.company}`;
    }
}

const car1 = new car("Toyota Camry", 2020, "Toyota Motor Corporation", 1);
const car2 = new car("Honda Accord", 2019, "Honda Motor Co., Ltd.", 2);

console.log(car1.printInfo());
console.log(car2.printInfo());