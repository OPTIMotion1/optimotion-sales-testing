# 🚀 OPTIMotion Sales Automation Testing

A comprehensive End-to-End (E2E) automation testing framework built with **Cypress** for the **OPTIMotion Sales** application. This project automates critical user workflows to ensure application quality, stability, and regression coverage.

---

## 📌 Project Overview

This repository contains automated test cases for validating the core functionality of the OPTIMotion Sales application. The test suite is designed to improve software quality by verifying user journeys and identifying UI or functional regressions during development.

---

## ✨ Features

- 🔐 Login Authentication Testing
- 👤 User Registration / Signup Testing
- 📋 Dashboard Validation
- 📝 KYC Verification Flow Testing
- ✅ Form Validation & Error Handling
- 🌐 UI Navigation Testing
- 🔄 Regression Testing
- 📱 Responsive UI Validation
- ⚡ Reusable Cypress Commands
- 📊 Custom Test Scenarios

---

## 🛠️ Tech Stack

| Technology | Version |
|------------|----------|
| Cypress | Latest |
| JavaScript | ES6+ |
| Node.js | v18+ |
| npm | Latest |

---

## 📂 Project Structure

```
.
├── cypress/
│   ├── e2e/
│   │   ├── login.cy.js
│   │   ├── signup.cy.js
│   │   ├── dashboard.cy.js
│   │   ├── kyc-flow.cy.js
│   │   └── customTest.cy.js
│   │
│   ├── fixtures/
│   ├── support/
│   └── screenshots/
│
├── cypress.config.js
├── package.json
└── README.md
```

---

## ⚙️ Installation

Clone the repository

```bash
git clone git@github.com:OPTIMotion1/optimotion-sales-testing.git
```

Navigate to the project

```bash
cd optimotion-sales-testing
```

Install dependencies

```bash
npm install
```

---

## ▶️ Running Tests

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
npx cypress run --spec "cypress/e2e/login.cy.js"
```

---

## 🧪 Test Coverage

The automation suite includes tests for:

- User Login
- User Signup
- Dashboard Navigation
- KYC Verification
- Form Validation
- Error Messages
- Button Visibility
- API Response Validation
- UI Components
- Custom User Scenarios

---

## 📈 Test Objectives

- Verify critical business workflows
- Reduce manual testing effort
- Detect regressions early
- Improve application reliability
- Ensure consistent user experience

---

## 📋 Prerequisites

- Node.js installed
- npm installed
- Git installed
- Cypress installed

---

## 🤝 Contributing

1. Create a new branch

```bash
git checkout -b feature/new-feature
```

2. Commit your changes

```bash
git commit -m "Add new test cases"
```

3. Push the branch

```bash
git push origin feature/new-feature
```

4. Create a Pull Request

---

## 📄 License

This project is intended for internal testing and quality assurance purposes.

---

## 👨‍💻 Author

**Shivam Parashar**

QA Automation Engineer

GitHub: https://github.com/OPTIMotion1

---

## ⭐ Acknowledgements

Special thanks to the OPTIMotion development and QA teams for their continuous support in building a reliable and scalable automation testing framework.




📁 cypress/
📁 screenshots/
📁 videos/
📁 fixtures/
📁 support/
📄 README.md
📄 LICENSE
📄 .gitignore
