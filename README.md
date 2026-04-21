# DemoQA Cypress Automation (UI + API)

## Overview
Automation project using Cypress for:
- UI testing (IMDb scenarios)
- API testing (PokéAPI)

The project demonstrates end-to-end flows, API validations, and reusable test architecture.

---

## Tech Stack
- Cypress (E2E & API testing)
- Node.js
- JavaScript

---

## Project Structure

DEMOQA/
├── cypress/
│   ├── fixtures/
│   │   └── example.json
│   └── support/
│       └── commands.js
├── node_modules/
├── .gitignore
├── cypress.config.js
├── package-lock.json
├── package.json
└── README.md

---

## Setup

Install dependencies:
npm install

---

## Run Tests

Open Cypress UI:
npx cypress open

Run all tests (headless):
npx cypress run

Run in specific browser:
npx cypress run --browser chrome
npx cypress run --browser firefox

---

## Test Coverage

### API (PokéAPI)

#### Berry endpoint
- Validate response using valid ID (200)
- Validate response using valid name (200)
- Validate error handling for invalid ID (404)
- Validate error handling for invalid name (404)

#### Berry Flavor endpoint
- Validate response using valid name (200)

#### Business Logic
- Retrieve all "spicy" berries
- Identify berry with highest potency
- Validate selected berry via `/berry/{name}` endpoint

### UI (IMDb)
- Search and navigation flows
- Menu interactions
- Ratings and filters
- Screenshots

### API (PokéAPI)
- Valid/invalid requests (ID & name)
- Status code validation
- Data validation
- Dynamic test (spicy berries → highest potency → validation)

---

## Design Approach
- Separation of UI and API tests
- Reusable custom commands
- Minimal hardcoded values
- Readable and maintainable test flows

---

## Notes
- `.env` is ignored for sensitive data (if used)
- `node_modules` and test artifacts are excluded via `.gitignore`

---

## Author
Automation practice project for learning and assessment purposes.