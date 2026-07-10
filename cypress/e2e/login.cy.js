describe("Optimotion Login", () => {

  beforeEach(() => {
    cy.visit("https://sales.optimotion.in/auth/login");
  });

  it("should open the login page", () => {
    cy.url().should("include", "/auth/login");
  });

});