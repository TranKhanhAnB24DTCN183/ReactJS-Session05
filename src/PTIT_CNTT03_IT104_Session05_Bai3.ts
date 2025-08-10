class employee{
    public name: string;
    protected _company: string;
    private _phone: string;

    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this._company = company;
        this._phone = phone;
    }
    getName(): string {
        return this.name;
    }

    getCompany(): string {
        return this._company;
    }
    setCompany(company: string): void {
        this._company = company;
    }


    getPhone(): string {
        return this._phone;
    }

    setPhone(phone: string): void {
        this._phone = phone;
    }

    printInfo(): string {
        return `Name: ${this.name}, Company: ${this._company}, Phone: ${this._phone}`;
    }
}

const emp1 = new employee("Tran Khanh An", "PTIT", "0385408745");
const emp2 = new employee("Tran Huu Khang", "FPT", "0987654321");
console.log(emp1.printInfo());
console.log(emp2.printInfo());