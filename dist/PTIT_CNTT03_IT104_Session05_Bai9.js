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
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    getYear() {
        return this.year;
    }
    setTitle(newTitle) {
        this.title = newTitle;
    }
    setAuthor(newAuthor) {
        this.author = newAuthor;
    }
    setYear(newYear) {
        this.year = newYear;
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
    deleteBookById(id) {
        const index = this.books.findIndex(b => b.getId() === id);
        if (index !== -1) {
            this.books.splice(index, 1);
            return true;
        }
        return false;
    }
    updateBookById(id, newTitle, newAuthor, newYear) {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.setTitle(newTitle);
            book.setAuthor(newAuthor);
            book.setYear(newYear);
            return true;
        }
        return false;
    }
    listBooks() {
        if (this.books.length === 0) {
            console.log("Thư viện trống.");
        }
        else {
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
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session05_Bai9.js.map