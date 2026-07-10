// cypress/e2e/newBooking.cy.js
//
// Covers: TC_BOOK_001 - TC_BOOK_008 in the tracker.
// All selectors below are PLACEHOLDERS based on your described steps.
// Inspect the real DOM and replace every `// TODO` selector before relying
// on this. Keeping each step as its own `it()` block so a failure in
// "deploy" doesn't hide whether "pay" actually worked, etc.
//
// NOTE: cy.session caches the login across tests so it only logs in once
// per run instead of once per test (faster, and closer to real usage).

describe("New Booking Flow - Optimotion Sales App", () => {
  let data;

  before(() => {
    cy.fixture("booking").then((fixture) => {
      data = fixture;
    });
  });

  beforeEach(() => {
    cy.session("agent-login", () => {
      cy.login();
    });
    cy.visit("/home");
    // TODO: click whatever opens the "New Booking" screen, e.g.
    // cy.contains("New Booking").click();
  });

  it("TC_BOOK_001: searches an existing customer by phone number", () => {
    // TODO: replace with the real search input selector
    cy.get('input[placeholder*="phone" i], input[name*="phone" i]')
      .first()
      .clear()
      .type(data.customerPhone);

    // TODO: trigger search if it's not auto-search-on-type
    // cy.get('button[aria-label="search"]').click();

    // TODO: assert the matched customer card/row appears
    cy.contains(data.customerPhone).should("be.visible");
  });

  it("TC_BOOK_002 (negative): searching an unregistered number should prompt to add a new customer, not crash or silently fail", () => {
    cy.get('input[placeholder*="phone" i], input[name*="phone" i]')
      .first()
      .clear()
      .type("9999999999"); // a number that should NOT exist in test data

    // TODO: assert a graceful "no customer found / create new" state appears
    cy.contains(/no.*found|add new customer|not registered/i).should("be.visible");
  });

  it("TC_BOOK_003: selects the KPHB hub", () => {
    cy.get('input[placeholder*="phone" i]').first().type(data.customerPhone);
    // TODO: replace with the real hub selector (dropdown/list/map pin)
    cy.contains(data.hub).click();
    // TODO: assert hub is shown as selected, e.g. highlighted chip
    cy.contains(data.hub).should("have.class", "selected");
  });

  it("TC_BOOK_004: selects Instagram as the lead source", () => {
    // TODO: open lead source dropdown and pick Instagram
    cy.get('[data-testid="lead-source"], select[name*="lead" i]')
      .first()
      .select(data.leadSource);
    cy.contains(data.leadSource).should("be.visible");
  });

  it("TC_BOOK_005: selects HS Premium / 7-day plan and the price shows ₹1799", () => {
    cy.contains(data.planName).click();
    cy.contains(data.planDuration).click();
    // The actual money assertion - if this fails, pricing config is broken
    cy.contains(`${data.planPrice}`).should("be.visible");
  });

  it("TC_BOOK_006: proceeds to payment, pays rent + security deposit, and total matches", () => {
    // TODO: click "Proceed to Pay" / similar
    cy.contains(/proceed.*pay|continue.*payment/i).click();

    // TODO: assert the breakdown - rent and security deposit should be
    // shown as separate line items, and their sum should equal the
    // charged/payable total. Replace these selectors with real ones.
    cy.get('[data-testid="rent-amount"]').invoke("text").then((rentText) => {
      cy.get('[data-testid="deposit-amount"]').invoke("text").then((depositText) => {
        cy.get('[data-testid="total-amount"]').invoke("text").then((totalText) => {
          const rent = parseFloat(rentText.replace(/[^0-9.]/g, ""));
          const deposit = parseFloat(depositText.replace(/[^0-9.]/g, ""));
          const total = parseFloat(totalText.replace(/[^0-9.]/g, ""));
          expect(rent + deposit).to.eq(total);
        });
      });
    });

    // TODO: complete the payment action (select mode, confirm, etc.)
    // cy.contains("Pay").click();
    cy.contains(/payment successful|paid/i, { timeout: 15000 }).should("be.visible");
  });

  it("TC_BOOK_007: deploys the bike and status updates to Active/Deployed", () => {
    // TODO: trigger deploy action for this booking
    cy.contains(/deploy/i).click();
    cy.contains(/deployed|active|ongoing/i).should("be.visible");
  });

  it("TC_BOOK_008: returns the bike and status updates to Returned/Completed", () => {
    // TODO: trigger return action for this booking
    cy.contains(/return/i).click();
    cy.contains(/returned|completed|closed/i).should("be.visible");
    // TODO: also verify deposit settlement/refund amount shown is correct
  });
});
