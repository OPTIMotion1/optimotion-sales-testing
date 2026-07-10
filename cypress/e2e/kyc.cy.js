describe("KYC Module", () => {

  beforeEach(() => {

    cy.login();

  });

  it("Verify KYC Page", () => {

    cy.visit("https://sales.optimotion.in/verify-documents");

    cy.url().should("include", "verify-documents");

  });

  it("KYC API", () => {

    cy.intercept("GET", "**/kyc/**").as("kyc");

    cy.visit("https://sales.optimotion.in/verify-documents");

    cy.wait("@kyc")
      .its("response.statusCode")
      .should("eq", 200);

  });

});