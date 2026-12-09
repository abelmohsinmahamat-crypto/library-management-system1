
import { Student } from "../models/Student.js";
import { Teacher } from "../models/Teacher.js";

import { StudentBorrowingStrategy } from "./StudentBorrowingStrategy.js";
import { TeacherBorrowingStrategy } from "./TeacherBorrowingStrategy.js";

export class BorrowingStrategy {

  static getStrategy(user) {

    if (user instanceof Student) {
      return new StudentBorrowingStrategy();
    }

    if (user instanceof Teacher) {
      return new TeacherBorrowingStrategy();
    }

    throw new Error("Unsupported user type.");
  }

}
