
import { Student } from "../models/Student.js";
import { Teacher } from "../models/Teacher.js";

export class UserFactory {

  static createUser(type, id, name, email) {

    switch (type.toLowerCase()) {

      case "student":
        return new Student(id, name, email);

      case "teacher":
        return new Teacher(id, name, email);

      default:
        throw new Error("Invalid user type: " + type);
    }

  }

}
