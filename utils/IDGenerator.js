
import { randomUUID } from "node:crypto";

export class IDGenerator {

  static generate() {
    return randomUUID();
  }

}
