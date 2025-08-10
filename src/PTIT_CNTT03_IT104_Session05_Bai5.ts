class rectangle{
    private _width: number;
    private _height: number;

    constructor(width: number, height: number) {
        this._width = width;
        this._height = height;
    }

    get width(): number {
        return this._width;
    }
    set width(value: number) {
        this._width = value;
    }

    get height(): number {
        return this._height;
    }
    set height(value: number) {
        this._height = value;
    }

    getArea(): number {
        return this._width * this._height;
    }

    getPerimeter(): number {
        return 2 * (this._width + this._height);
    }

    printInfo(): string {
        return `Width: ${this._width}, Height: ${this._height}, Area: ${this.getArea()}, Perimeter: ${this.getPerimeter()}`;
    }
}

const rect1 = new rectangle(5, 10);
const rect2 = new rectangle(3, 7);

console.log(rect1.printInfo());
console.log(rect2.printInfo());