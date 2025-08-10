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

    public setId(newId: number): void {
        this.id = newId;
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

    public editBookById(id: number, newTitle: string, newAuthor: string, newYear: number): boolean {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.title = newTitle;
            book.author = newAuthor;
            book.year = newYear;
            return true;
        }
        return false;
    }

    public listBooks(): void {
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
} else {
    console.log("Không tìm thấy sách!");
}

console.log("\nDanh sách sau khi sửa:");
library.listBooks();
