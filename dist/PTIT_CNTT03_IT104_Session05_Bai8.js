class Book {
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
    getId() {
        return this.id;
    }
    toString() {
        return `ID: ${this.id} | ${this.title} - ${this.author} (${this.year})`;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    searchBooksByTitle(title) {
        const foundBooks = this.books.filter(b => b.title.toLowerCase().includes(title.toLowerCase()));
        if (foundBooks.length > 0) {
            foundBooks.forEach(b => console.log(b.toString()));
        }
        else {
            console.log("Không tìm thấy sách nào.");
        }
    }
    listBooks() {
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
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session05_Bai8.js.map