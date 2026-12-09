
export class LibraryService {
  constructor(subject, strategyProvider) {
    // Dépendances injectées
    this.subject = subject;
    this.strategyProvider = strategyProvider;

    // Données de la bibliothèque
    this.books = [];
    this.users = [];
    this.borrowedBooks = new Map();
  }

  // Ajouter un livre
  addBook(book) {
    const alreadyExists = this.books.some(
      item => item.id === book.id
    );

    if (alreadyExists) {
      throw new Error("This book already exists.");
    }

    this.books.push(book);

    this.subject.notify("BOOK_ADDED", {
      id: book.id,
      title: book.title
    });
  }

  // Enregistrer un utilisateur
  addUser(user) {
    const alreadyExists = this.users.some(
      item => item.id === user.id
    );

    if (alreadyExists) {
      throw new Error("This user already exists.");
    }

    this.users.push(user);
    this.borrowedBooks.set(user.id, []);

    this.subject.notify("USER_REGISTERED", {
      id: user.id,
      name: user.name
    });
  }

  // Emprunter un livre
  borrowBook(user, bookId) {
    const registeredUser = this.users.find(
      item => item.id === user.id
    );

    if (!registeredUser) {
      throw new Error("User is not registered.");
    }

    const book = this.books.find(
      item => item.id === bookId
    );

    if (!book) {
      throw new Error("Book not found.");
    }

    const borrowed = this.borrowedBooks.get(user.id);

    // Récupérer la stratégie adaptée à l'utilisateur
    const strategy = this.strategyProvider(user);

    if (!strategy.canBorrow(user, borrowed)) {
      throw new Error("Borrowing limit reached.");
    }

    book.borrow();
    borrowed.push(book);

    this.subject.notify("BOOK_BORROWED", {
      user: user.name,
      book: book.title
    });
  }

  // Retourner un livre
  returnBook(user, bookId) {
    const borrowed = this.borrowedBooks.get(user.id);

    if (!borrowed) {
      throw new Error("User is not registered.");
    }

    const index = borrowed.findIndex(
      book => book.id === bookId
    );

    if (index === -1) {
      throw new Error("This user has not borrowed this book.");
    }

    const book = borrowed[index];

    book.returnBook();
    borrowed.splice(index, 1);

    this.subject.notify("BOOK_RETURNED", {
      user: user.name,
      book: book.title
    });
  }

  // Afficher tous les livres
  listBooks() {
    return [...this.books];
  }

  // Afficher tous les utilisateurs
  listUsers() {
    return [...this.users];
  }

  // Afficher les livres empruntés par un utilisateur
  getBorrowedBooks(userId) {
    return [...(this.borrowedBooks.get(userId) || [])];
  }
}
