class Book {
    private id: number;
    public title: string;
    public author: string;
    public year: number;

    constructor(id: number, title: string, author: string, year: number) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }

    public getId(): number {
        return this.id;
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

    public searchBooksByTitle(title: string): void {
        const foundBooks = this.books.filter(
            b => b.title.toLowerCase().includes(title.toLowerCase())
        );
        if (foundBooks.length > 0) {
            foundBooks.forEach(b => console.log(b.toString()));
        } else {
            console.log("Không tìm thấy sách nào.");
        }
    }

    public listBooks(): void {
        this.books.forEach(book => console.log(book.toString()));
    }
}

const library = new Library();

library.addBook(new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài", 1941));
library.addBook(new Book(2, "Lão Hạc", "Nam Cao", 1943));
library.addBook(new Book(3, "Chiếc Thuyền Ngoài Xa", "Nguyễn Minh Châu", 1983));
library.addBook(new Book(4, "Dế Mèn Học Khôn", "Tô Hoài", 1950));

console.log("Danh sách tất cả sách:");
library.listBooks();

console.log("\nKết quả tìm kiếm với từ khóa 'Dế Mèn':");
library.searchBooksByTitle("Dế Mèn");
