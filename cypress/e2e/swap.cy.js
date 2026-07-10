describe("Swap Module", () => {

  beforeEach(() => {

    cy.login();

  });

  it("Asset Swap", () => {

    cy.visit("https://sales.optimotion.in/swap/search-swap-active-booking");

    cy.url().should("include", "swap");

  });

  it("Battery Swap", () => {

    cy.visit("https://sales.optimotion.in/battery-swap/search-swap-battery-booking");

    cy.url().should("include", "battery-swap");

  });

  it("Swap Payment API", () => {

    cy.intercept("POST", "**/payments/asset-swap-order").as("swap");

    cy.visit("https://sales.optimotion.in/swap/individual/amount-to-be-paid");

    cy.contains("Pay").click();

    cy.wait("@swap")
      .its("response.statusCode")
      .should("eq", 201);

  });

});