
import { Book } from "./models/Book.js";

import { UserFactory } from "./factories/UserFactory.js";

import { Subject } from "./observers/Subject.js";
import { LibraryObserver } from "./observers/LibraryObserver.js";

import { LibraryService } from "./services/LibraryService.js";

import { BorrowingStrategy } from "./strategies/BorrowingStrategy.js";

import { Validator } from "./utils/Validator.js";
import { IDGenerator } from "./utils/IDGenerator.js";

// ==================================
// 1. INITIALISER LES OBSERVERS
// ==================================

const subject = new Subject();

const observer = new LibraryObserver();

subject.subscribe(observer);

// ==================================
// 2. INITIALISER LE SERVICE
// ==================================

const library = new LibraryService(
  subject,
  BorrowingStrategy.getStrategy
);

// ==================================
// 3. CREER LES UTILISATEURS
// ==================================

const studentName = "Mohsin";
const studentEmail = "mohsin@example.com";

Validator.validateRequired(studentName, "Student name");
Validator.validateEmail(studentEmail);

const student = UserFactory.createUser(
  "student",
  IDGenerator.generate(),
  studentName,
  studentEmail
);

const teacher = UserFactory.createUser(
  "teacher",
  IDGenerator.generate(),
  "Ahmed",
  "ahmed@example.com"
);

// Enregistrer les utilisateurs
library.addUser(student);
library.addUser(teacher);

// ==================================
// 4. CREER LES LIVRES
// ==================================

const book1 = new Book(
  IDGenerator.generate(),
  "JavaScript Basics",
  "John Smith"
);

const book2 = new Book(
  IDGenerator.generate(),
  "Clean Code",
  "Robert C. Martin"
);

const book3 = new Book(
  IDGenerator.generate(),
  "Design Patterns",
  "Erich Gamma"
);

// Ajouter les livres
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

// ==================================
// 5. TESTER LES EMPRUNTS
// ==================================

console.log("\n========== BORROW BOOK ==========");

library.borrowBook(student, book1.id);
library.borrowBook(student, book2.id);

// ==================================
// 6. AFFICHER LES LIVRES EMPRUNTES
// ==================================

console.log("\n========== BORROWED BOOKS ==========");

console.log(
  library.getBorrowedBooks(student.id)
);

// ==================================
// 7. RETOURNER UN LIVRE
// ==================================

console.log("\n========== RETURN BOOK ==========");

library.returnBook(student, book1.id);

// ==================================
// 8. AFFICHER LES LIVRES
// ==================================

console.log("\n========== ALL BOOKS ==========");

console.log(library.listBooks());

// ==================================
// 9. AFFICHER LES UTILISATEURS
// ==================================

console.log("\n========== ALL USERS ==========");

console.log(library.listUsers());

console.log("\nLibrary Management System completed!");
