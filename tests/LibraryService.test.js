
import { test } from "node:test";
import assert from "node:assert/strict";

import { Book } from "../models/Book.js";
import { UserFactory } from "../factories/UserFactory.js";
import { LibraryService } from "../services/LibraryService.js";
import { BorrowingStrategy } from "../strategies/BorrowingStrategy.js";
import { IDGenerator } from "../utils/IDGenerator.js";

// Créer une bibliothèque pour chaque test
function createTestLibrary() {
  const events = [];

  // Faux Subject pour observer les notifications
  const subject = {
    notify(event, data) {
      events.push({ event, data });
    }
  };

  const library = new LibraryService(
    subject,
    BorrowingStrategy.getStrategy
  );

  const student = UserFactory.createUser(
    "student",
    IDGenerator.generate(),
    "Mohsin",
    "mohsin@example.com"
  );

  library.addUser(student);

  return { library, student, events };
}

// Créer un livre de test
function createBook(title = "JavaScript Basics") {
  return new Book(
    IDGenerator.generate(),
    title,
    "John Smith"
  );
}

// TEST 1 : Ajouter un livre
test("should add a book to the library", () => {
  const { library } = createTestLibrary();
  const book = createBook();

  library.addBook(book);

  assert.equal(library.listBooks().length, 1);
  assert.equal(library.listBooks()[0].title, book.title);
});

// TEST 2 : Empêcher les doublons
test("should reject a duplicate book ID", () => {
  const { library } = createTestLibrary();
  const book = createBook();

  library.addBook(book);

  assert.throws(() => {
    library.addBook(book);
  }, /already exists/);
});

// TEST 3 : Emprunter un livre
test("should allow a student to borrow a book", () => {
  const { library, student } = createTestLibrary();
  const book = createBook();

  library.addBook(book);
  library.borrowBook(student, book.id);

  assert.equal(book.isAvailable, false);
  assert.equal(
    library.getBorrowedBooks(student.id).length,
    1
  );
});

// TEST 4 : Retourner un livre
test("should allow a student to return a book", () => {
  const { library, student } = createTestLibrary();
  const book = createBook();

  library.addBook(book);
  library.borrowBook(student, book.id);
  library.returnBook(student, book.id);

  assert.equal(book.isAvailable, true);
  assert.equal(
    library.getBorrowedBooks(student.id).length,
    0
  );
});

// TEST 5 : Respecter la limite d'emprunt
test("should reject borrowing beyond the student limit", () => {
  const { library, student } = createTestLibrary();

  const books = [
    createBook("Book 1"),
    createBook("Book 2"),
    createBook("Book 3"),
    createBook("Book 4")
  ];

  books.forEach(book => library.addBook(book));

  // L'étudiant peut emprunter 3 livres
  library.borrowBook(student, books[0].id);
  library.borrowBook(student, books[1].id);
  library.borrowBook(student, books[2].id);

  // Le quatrième emprunt doit être refusé
  assert.throws(() => {
    library.borrowBook(student, books[3].id);
  }, /Borrowing limit reached/);

  // Le quatrième livre doit rester disponible
  assert.equal(books[3].isAvailable, true);
});

// TEST 6 : Vérifier les notifications
test("should notify observers about library events", () => {
  const { library, student, events } = createTestLibrary();
  const book = createBook();

  library.addBook(book);
  library.borrowBook(student, book.id);
  library.returnBook(student, book.id);

  const eventNames = events.map(item => item.event);

  assert.deepEqual(eventNames, [
    "USER_REGISTERED",
    "BOOK_ADDED",
    "BOOK_BORROWED",
    "BOOK_RETURNED"
  ]);
});

test("should allow a teacher to borrow up to 5 books", () => {
  const subject = {
    notify() {}
  };

  const library = new LibraryService(
    subject,
    BorrowingStrategy.getStrategy
  );

  const teacher = UserFactory.createUser(
    "teacher",
    IDGenerator.generate(),
    "Ahmed",
    "ahmed@example.com"
  );

  library.addUser(teacher);

  const books = Array.from(
    { length: 6 },
    (_, index) => createBook(`Teacher Book ${index + 1}`)
  );

  books.forEach(book => library.addBook(book));

  // L'enseignant emprunte ses 5 premiers livres
  books.slice(0, 5).forEach(book => {
    library.borrowBook(teacher, book.id);
  });

  // Le sixième emprunt doit être refusé
  assert.throws(() => {
    library.borrowBook(teacher, books[5].id);
  }, /Borrowing limit reached/);

  assert.equal(
    library.getBorrowedBooks(teacher.id).length,
    5
  );

  assert.equal(books[5].isAvailable, true);
});
