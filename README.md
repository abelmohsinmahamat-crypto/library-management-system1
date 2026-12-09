
# Library Management System

## Description
A modular Library Management System developed
with JavaScript and Node.js using ES modules.

## Features
- Add and manage books
- Register students and teachers
- Borrow and return books
- Apply borrowing limits
- Notify observers about library events
- Validate user information
- Generate unique IDs

## Design Patterns
- Factory Pattern: creates users.
- Strategy Pattern: manages borrowing rules.
- Observer Pattern: notifies library events.
- Dependency Injection: provides dependencies
  to the LibraryService.

## Project Structure
- models/: Book and User classes
- factories/: UserFactory
- strategies/: borrowing strategies
- observers/: event notifications
- services/: LibraryService
- utils/: reusable utilities
- tests/: automated tests

## Installation
npm install

## Run the application
npm start

## Run automated tests
npm test

## Technologies
- JavaScript
- Node.js
- ES Modules
- Node.js Test Runner
