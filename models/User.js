
export class User {
  constructor(id, name, email) {
    if (new.target === User) {
      throw new Error("User is an abstract class.");
    }

    this.id = id;
    this.name = name;
    this.email = email;
  }

  getBorrowingLimit() {
    throw new Error("Method must be implemented.");
  }
}
