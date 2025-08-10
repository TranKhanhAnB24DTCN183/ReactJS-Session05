class rectangle {
    constructor(width, height) {
        this._width = width;
        this._height = height;
    }
    get width() {
        return this._width;
    }
    set width(value) {
        this._width = value;
    }
    get height() {
        return this._height;
    }
    set height(value) {
        this._height = value;
    }
    getArea() {
        return this._width * this._height;
    }
    getPerimeter() {
        return 2 * (this._width + this._height);
    }
    printInfo() {
        return `Width: ${this._width}, Height: ${this._height}, Area: ${this.getArea()}, Perimeter: ${this.getPerimeter()}`;
    }
}
const rect1 = new rectangle(5, 10);
const rect2 = new rectangle(3, 7);
console.log(rect1.printInfo());
console.log(rect2.printInfo());
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session05_Bai5.js.map