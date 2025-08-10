class vehicle {
    constructor(name, year, company) {
        this._name = name;
        this._year = year;
        this._company = company;
    }
    get name() {
        return this._name;
    }
    set name(value) {
        this._name = value;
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
}
const vehicle1 = new vehicle("Toyota", 2020, "Toyota Motor Corporation");
const vehicle2 = new vehicle("Honda", 2019, "Honda Motor Co., Ltd.");
console.log(`Vehicle 1: ${vehicle1.name}, Year: ${vehicle1.year}, Company: ${vehicle1.company}`);
console.log(`Vehicle 2: ${vehicle2.name}, Year: ${vehicle2.year}, Company: ${vehicle2.company}`);
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session05_Bai1.js.map