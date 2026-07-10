# Optimotion Sales Application - Cypress Automation Testing

## Project Overview

This project contains automated end-to-end test cases for the **Optimotion Sales Application** using **Cypress**. The automation suite validates the core business workflows including login, customer search, booking, payment, KYC verification, asset assignment, swap operations, return process, and reporting.

The objective of this project is to ensure the application's functionality, reliability, and API responses through automated testing.

---

## Tech Stack

- Cypress 15.x
- JavaScript
- Node.js
- Git & GitHub
- VS Code

---

## Project Structure

```
Optimotion-Cypress
│
├── cypress
│   ├── e2e
│   │   ├── login.cy.js
│   │   ├── dashboard.cy.js
│   │   ├── users.cy.js
│   │   ├── booking.cy.js
│   │   ├── payment.cy.js
│   │   ├── kyc.cy.js
│   │   ├── swap.cy.js
│   │   ├── return.cy.js
│   │   ├── reports.cy.js
│   │   └── settings.cy.js
│   │
│   ├── fixtures
│   │   └── example.json
│   │
│   └── support
│       ├── commands.js
│       └── e2e.js
│
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md
```

---

## Features Tested

### Authentication
- Login
- Session Validation
- Authentication APIs

### Dashboard
- Dashboard Loading
- Analytics Validation
- Vehicle Analytics

### User Module
- Customer Search
- User Search API
- Navigation

### Booking Module
- Customer Selection
- Hub Selection
- Package Selection
- Model & Plan Selection
- Booking Flow

### Payment Module
- Rental Payment
- Security Deposit Payment
- Payment Order Creation

### KYC Module
- KYC Verification
- Document Validation
- KYC APIs

### Asset Management
- Asset Assignment
- Vehicle Deployment

### Swap Module
- Asset Swap
- Battery Swap
- Swap Payment

### Return Module
- Return Process
- Additional Charges
- Return Payment

### Reports
- Active Bookings
- Booking Details
- Booking Reports

---

## Testing Types Performed

- Functional Testing
- UI Testing
- Smoke Testing
- Regression Testing
- API Testing
- End-to-End Testing
- Navigation Testing
- Authentication Testing

---

## Installation

Clone the repository

```bash
git clone https://github.com/OPTIMotion1/optimotion-sales-testing.git
```

Move into the project

```bash
cd optimotion-sales-testing
```

Install dependencies

```bash
npm install
```

---

## Running Cypress

Open Cypress Test Runner

```bash
npx cypress open
```

Run all tests in headless mode

```bash
npx cypress run
```

Run a specific test

```bash
npx cypress run --spec cypress/e2e/login.cy.js
```

---

## Test Modules

| Module | Status |
|---------|--------|
| Login | ✅ |
| Dashboard | ✅ |
| Users | ✅ |
| Booking | ✅ |
| Payment | ✅ |
| KYC | ✅ |
| Asset Assignment | ✅ |
| Swap | ✅ |
| Return | ✅ |
| Reports | ✅ |

---

## API Validation

The automation validates important APIs including:

- Customer Login
- Customer Search
- Analytics
- Vehicle Analytics
- Booking APIs
- Rental Payment
- Security Deposit Payment
- KYC
- Asset Assignment
- Swap
- Battery Swap
- Return Order

---

## Challenges Faced

- Dynamic UI elements required stable selectors.
- Initial authentication requests returned expected `401` responses before login.
- Payment gateway (Razorpay) redirects cannot be fully automated through UI.
- Dynamic URLs required flexible assertions.
- Some API calls depend on valid customer data and authenticated sessions.

---

## Future Improvements

- Add Data-Driven Testing using fixtures.
- Generate HTML reports using Mochawesome.
- Integrate with GitHub Actions for CI/CD.
- Capture screenshots on failures.
- Implement cross-browser execution.
- Add performance and accessibility testing.
- Increase test coverage with negative scenarios and edge cases.

---

## Author

**Shivam Parashar**

QA Automation Intern

Automation Tool: Cypress

Language: JavaScript

Version Control: Git & GitHub

---

## License

This project is intended for educational and automation testing purposes.
