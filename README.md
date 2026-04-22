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

```bash
DemoQA/
├── cypress/
│   ├── e2e/
│   │   ├── api/
│   │   │   ├── berry/
│   │   │   │   ├── berry.valid.cy.js
│   │   │   │   └── berry.invalid.cy.js
│   │   │   └── berry-flavor/
│   │   │       ├── flavor.logic.cy.js
│   │   │       └── flavor.valid.cy.js
│   │   │
│   │   └── imdb/
│   │       ├── searchBar.cy.js
│   │       └── topBoxOffice.cy.js
│   │
│   ├── fixtures/
│   │   └── testData.json
│   │
│   ├── pages/
│   │   ├── ActorPage.js
│   │   ├── HomePage.js
│   │   ├── MenuPage.js
│   │   ├── MoviePage.js
│   │   ├── SearchResultsPage.js
│   │   └── TopBoxOfficePage.js
│   │
│   ├── screenshots/
│   │
│   └── support/
│       ├── commands.js
│       └── e2e.js
│
├── node_modules/
├── .gitignore
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md
```

---

## Setup

Install dependencies:
npm install

---

## Run Tests

Open Cypress UI (recommended):
npx cypress open

Select E2E Testing from Cypress UI, then "Start E2E Testing in Edge" or other browser you have installed.


Run all tests (headless):
npx cypress run

Run in specific browser:
npx cypress run --browser chrome
npx cypress run --browser firefox

---

## Test Coverage

### UI (IMDb)
- Search and navigation flows
- Menu interactions
- Ratings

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


---

## Test Plan

- IMDB-UI-001 - should search upcoming movies for specific actor
- IMDB-UI-002 - should rate a movie
- IMDB-UI-003 -  should navigate shows and open specific photo
- Poke-API-001 - should return berry data with valid id
- Poke-API-002 - should return berry data with valid name
- Poke-API-003 - should return error with invalid id
- Poke-API-004 - should return error with invalid name
- Poke-API-005 - should return berry-flavor data with valid name
- Poke-API-006 - should find spicy berry with highest potency and verify it

---

## Design Approach
- Cypress used for both UI and API to simplify stack
- Separation of UI and API tests
- Reusable custom pages
- Minimal hardcoded values
- Readable and maintainable test flows

---

## Security
- Dependencies audited using `npm audit`
- No high or critical vulnerabilities found

---

## Notes
- `.env` is ignored for sensitive data (if used)
- `node_modules` and test artifacts are excluded via `.gitignore`

---

## Author
Automation practice project for learning and assessment purposes.