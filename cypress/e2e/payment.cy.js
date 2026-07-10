describe("Payment Module", () => {

  beforeEach(() => {

    cy.login();

  });

  it("Rental Payment API", () => {

    cy.visit("https://sales.optimotion.in/rental-payment");

    cy.intercept("POST", "**/payments/create-order").as("payment");

    cy.contains("Pay").click();

    cy.wait("@payment")
      .its("response.statusCode")
      .should("eq", 201);

  });

  it("Security Deposit Payment", () => {

    cy.visit("https://sales.optimotion.in/sd-payment");

    cy.intercept("POST", "**/payments/sd-order").as("sd");

    cy.contains("Pay").click();

    cy.wait("@sd")
      .its("response.statusCode")
      .should("eq", 201);

  });

});