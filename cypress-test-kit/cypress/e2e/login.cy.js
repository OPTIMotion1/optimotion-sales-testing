// cypress/e2e/login.cy.js
describe("Login - Optimotion Sales App", () => {

  it("TC_LOGIN_001: logs in with valid credentials", () => {
    cy.login(); // uses Cypress.env values by default
    cy.url().should("not.include", "/login");
    // TODO: replace with a real assertion, e.g.:
    // cy.get('[data-testid="dashboard-title"]').should("be.visible");
  });

  it("TC_LOGIN_002: shows error with invalid credentials", () => {
    cy.visit("/home");
    cy.get('input[name="username"], input[type="email"]').first().type("invaliduser");
    cy.get('input[type="password"]').first().type("wrongpassword", { log: false });
    cy.get('button[type="submit"], button:contains("Login")').first().click();
    // TODO: replace selector with the real error message element
    cy.contains(/invalid|incorrect|error/i).should("be.visible");
  });

  it("TC_LOGIN_003: shows validation on empty fields", () => {
    cy.visit("/home");
    cy.get('button[type="submit"], button:contains("Login")').first().click();
    // TODO: replace with actual validation message selector/text
    cy.contains(/required|cannot be empty/i).should("be.visible");
  });
});
