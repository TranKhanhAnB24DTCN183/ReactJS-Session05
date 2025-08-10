class Book {
    private id: number;
    private title: string;
    private author: string;

    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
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
}

class Library {
    private books: Book[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
        console.log(`Đã thêm sách: ${book.getTitle()}`);
    }

    public displayBooks(): void {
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