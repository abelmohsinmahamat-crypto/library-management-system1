
import { User } from "./User.js";

export class Teacher extends User {
  getBorrowingLimit() {
    return 5;
  }
}
