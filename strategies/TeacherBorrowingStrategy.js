
export class TeacherBorrowingStrategy {

  canBorrow(user, borrowedBooks) {
    return borrowedBooks.length < user.getBorrowingLimit();
  }

}
