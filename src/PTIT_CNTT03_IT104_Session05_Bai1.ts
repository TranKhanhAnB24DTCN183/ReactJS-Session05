class vehicle {
    private _name: string;
    private _year: number;
    private _company: string;

    constructor(name: string, year: number, company: string) {
        this._name = name;
        this._year = year;
        this._company = company;
    }

    get name(): string {
        return this._name;
    }

    set name(value: string) {
        this._name = value;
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
}

const vehicle1 = new vehicle("Toyota", 2020, "Toyota Motor Corporation");
const vehicle2 = new vehicle("Honda", 2019, "Honda Motor Co., Ltd.");

console.log(`Vehicle 1: ${vehicle1.name}, Year: ${vehicle1.year}, Company: ${vehicle1.company}`);
console.log(`Vehicle 2: ${vehicle2.name}, Year: ${vehicle2.year}, Company: ${vehicle2.company}`);
