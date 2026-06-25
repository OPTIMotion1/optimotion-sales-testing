describe("My Custom Test", () => {
  it("does something specific", () => {
    cy.visit("/home");

    // paste real selector from Selector Playground here
    cy.get('#email').type("parichya.gautam@gmail.com");
    cy.get('#password').type("Optimotion!pass1");
    cy.get('.login-btn').click();

    // assertion - what should be true after this?
    cy.url().should("include", "/dashboard");
  });
});