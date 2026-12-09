
export class Subject {

  constructor() {
    this.observers = [];
  }

  // Add an observer
  subscribe(observer) {
    this.observers.push(observer);
  }

  // Remove an observer
  unsubscribe(observer) {
    this.observers = this.observers.filter(
      item => item !== observer
    );
  }

  // Notify all observers
  notify(event, data) {
    this.observers.forEach(observer => {
      observer.update(event, data);
    });
  }

}
