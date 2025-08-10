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
    setId(newId) {
        this.id = newId;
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
    editBookById(id, newTitle, newAuthor, newYear) {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.title = newTitle;
            book.author = newAuthor;
            book.year = newYear;
            return true;
        }
        return false;
    }
    listBooks() {
        this.books.forEach(book => console.log(book.toString()));
    }
}
const library = new Library();
library.addBook(new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài", 1941));
library.addBook(new Book(2, "Lão Hạc", "Nam Cao", 1943));
library.addBook(new Book(3, "Chiếc Thuyền Ngoài Xa", "Nguyễn Minh Châu", 1983));
console.log("📚 Danh sách ban đầu:");
library.listBooks();
console.log("\n✏ Sửa sách có id = 2...");
const updated = library.editBookById(2, "Lão Hạc (Bản mới)", "Nam Cao", 1945);
if (updated) {
    console.log("Sửa thành công!");
}
else {
    console.log("Không tìm thấy sách!");
}
console.log("\nDanh sách sau khi sửa:");
library.listBooks();
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session05_Bai7.js.map