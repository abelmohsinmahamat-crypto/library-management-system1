
export class StudentBorrowingStrategy {

  canBorrow(user, borrowedBooks) {
    return borrowedBooks.length < user.getBorrowingLimit();
  }

}
