
export class Book {
  constructor(id, title, author) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.isAvailable = true;
  }

  borrow() {
    if (!this.isAvailable) {
      throw new Error("This book is already borrowed.");
    }

    this.isAvailable = false;
    console.log(`${this.title} has been borrowed.`);
  }

  returnBook() {
    if (this.isAvailable) {
      throw new Error("This book is already available.");
    }

    this.isAvailable = true;
    console.log(`${this.title} has been returned.`);
  }
}
