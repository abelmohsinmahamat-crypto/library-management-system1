
import { User } from "./User.js";

export class Student extends User {
  getBorrowingLimit() {
    return 3;
  }
}
