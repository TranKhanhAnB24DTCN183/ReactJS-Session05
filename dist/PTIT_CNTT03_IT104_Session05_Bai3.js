class employee {
    constructor(name, company, phone) {
        this.name = name;
        this._company = company;
        this._phone = phone;
    }
    getName() {
        return this.name;
    }
    getCompany() {
        return this._company;
    }
    setCompany(company) {
        this._company = company;
    }
    getPhone() {
        return this._phone;
    }
    setPhone(phone) {
        this._phone = phone;
    }
    printInfo() {
        return `Name: ${this.name}, Company: ${this._company}, Phone: ${this._phone}`;
    }
}
const emp1 = new employee("Tran Khanh An", "PTIT", "0385408745");
const emp2 = new employee("Tran Huu Khang", "FPT", "0987654321");
console.log(emp1.printInfo());
console.log(emp2.printInfo());
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session05_Bai3.js.map