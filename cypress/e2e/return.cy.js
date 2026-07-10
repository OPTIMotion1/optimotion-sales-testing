describe("Return Module", () => {

  beforeEach(() => {

    cy.login();

  });

  it("Return Booking", () => {

    cy.visit("https://sales.optimotion.in/return/search-active-booking");

    cy.url().should("include", "return");

  });

  it("Return Order API", () => {

    cy.intercept("PATCH", "**/payments/return-order").as("return");

    cy.visit("https://sales.optimotion.in/return/amount-to-be-paid");

    cy.contains("Submit").click();

    cy.wait("@return")
      .its("response.statusCode")
      .should("eq", 200);

  });

});