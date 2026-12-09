
export class LibraryObserver {

  update(event, data) {
    console.log("\n===== LIBRARY NOTIFICATION =====");

    console.log("Event:", event);

    console.log("Details:", data);

    console.log("================================\n");
  }

}
