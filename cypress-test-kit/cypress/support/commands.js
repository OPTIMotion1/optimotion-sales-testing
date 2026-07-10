Cypress.Commands.add("login", (username, password) => {
  cy.visit("/home");

  cy.env(["testUsername", "testPassword"]).then(({ testUsername, testPassword }) => {
    const user = username || testUsername;
    const pass = password || testPassword;

    cy.get('input[name="username"], input[type="email"], input[id*="user" i]')
      .first()
      .clear()
      .type(user);

    cy.get('input[type="password"]').first().clear().type(pass, { log: false });

    cy.get('button[type="submit"], button:contains("Login"), button:contains("Sign In")')
      .first()
      .click();
  });

  cy.url().should("not.include", "/login");
});