describe("Booking Module", () => {

  beforeEach(() => {
    cy.login();
  });

  it("Open Search User Page", () => {

    cy.visit("https://sales.optimotion.in/search-user");

    cy.url().should("include", "search-user");

  });

  it("Search Customer", () => {

    cy.visit("https://sales.optimotion.in/search-user");

    cy.intercept("GET", "**/customer/all-users*").as("users");

    cy.get("input").first().type("96446");

    cy.wait("@users")
      .its("response.statusCode")
      .should("eq", 200);

  });

  it("Open Package Page", () => {

    cy.visit("https://sales.optimotion.in/choose-package");

    cy.intercept("GET", "**/package/all").as("package");

    cy.wait("@package")
      .its("response.statusCode")
      .should("eq", 200);

  });

  it("Open Model & Plan", () => {

    cy.visit("https://sales.optimotion.in/choose-model-and-plan");

    cy.intercept("GET", "**/plan/all").as("plans");

    cy.wait("@plans")
      .its("response.statusCode")
      .should("eq", 200);

  });

});