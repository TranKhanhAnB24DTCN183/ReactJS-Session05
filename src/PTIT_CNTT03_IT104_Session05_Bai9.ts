class Book {
    private id: number;
    private title: string;
    private author: string;
    private year: number;

    constructor(id: number, title: string, author: string, year: number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }

    public getId(): number {
        return this.id;
    }

    public getTitle(): string {
        return this.title;
    }

    public getAuthor(): string {
        return this.author;
    }

    public getYear(): number {
        return this.year;
    }

    public setTitle(newTitle: string): void {
        this.title = newTitle;
    }

    public setAuthor(newAuthor: string): void {
        this.author = newAuthor;
    }

    public setYear(newYear: number): void {
        this.year = newYear;
    }

    public toString(): string {
        return `ID: ${this.id} | ${this.title} - ${this.author} (${this.year})`;
    }
}

class Library {
    private books: Book[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
    }

    public deleteBookById(id: number): boolean {
        const index = this.books.findIndex(b => b.getId() === id);
        if (index !== -1) {
            this.books.splice(index, 1);
            return true;
        }
        return false;
    }

    public updateBookById(id: number, newTitle: string, newAuthor: string, newYear: number): boolean {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.setTitle(newTitle);
            book.setAuthor(newAuthor);
            book.setYear(newYear);
            return true;
        }
        return false;
    }

    public listBooks(): void {
        if (this.books.length === 0) {
            console.log("Thư viện trống.");
        } else {
            this.books.forEach(book => console.log(book.toString()));
        }
    }
}

const library = new Library();

library.addBook(new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài", 1941));
library.addBook(new Book(2, "Lão Hạc", "Nam Cao", 1943));
library.addBook(new Book(3, "Chiếc Thuyền Ngoài Xa", "Nguyễn Minh Châu", 1983));

console.log("Danh sách ban đầu:");
library.listBooks();

console.log("\nChỉnh sửa sách ID = 2:");
library.updateBookById(2, "Lão Hạc (Bản mới)", "Nam Cao", 1945);
library.listBooks();

console.log("\nXóa sách ID = 1:");
library.deleteBookById(1);
library.listBooks();
