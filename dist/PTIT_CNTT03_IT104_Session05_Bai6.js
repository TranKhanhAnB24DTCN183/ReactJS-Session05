class Book {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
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
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
        console.log(`Đã thêm sách: ${book.getTitle()}`);
    }
    displayBooks() {
        console.log("\nDanh sách sách trong thư viện:");
        this.books.forEach(book => {
            console.log(`ID: ${book.getId()}, Tiêu đề: ${book.getTitle()}, Tác giả: ${book.getAuthor()}`);
        });
    }
}
const book1 = new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
const book2 = new Book(2, "Số Đỏ", "Vũ Trọng Phụng");
const book3 = new Book(3, "Truyện Kiều", "Nguyễn Du");
const book4 = new Book(4, "Nhật Ký Trong Tù", "Hồ Chí Minh");
const book5 = new Book(5, "Tắt Đèn", "Ngô Tất Tố");
const library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.displayBooks();
export {};
//# sourceMappingURL=PTIT_CNTT03_IT104_Session05_Bai6.js.map