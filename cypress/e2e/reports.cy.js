describe("Reports Module", () => {

  beforeEach(() => {

    cy.login();

  });

  it("Bookings Page", () => {

    cy.visit("https://sales.optimotion.in/bookings");

    cy.url().should("include", "bookings");

  });

  it("Active Bookings", () => {

    cy.visit("https://sales.optimotion.in/active-bookings");

    cy.intercept("GET", "**/transaction/list*").as("booking");

    cy.wait("@booking")
      .its("response.statusCode")
      .should("eq", 200);

  });

  it("Booking Details", () => {

    cy.intercept("GET", "**/transaction/data/**").as("details");

    cy.visit("https://sales.optimotion.in/booking-details");

    cy.wait("@details")
      .its("response.statusCode")
      .should("eq", 200);

  });

});