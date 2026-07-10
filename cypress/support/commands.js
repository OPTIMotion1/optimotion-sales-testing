Cypress.Commands.add("login",()=>{

    cy.visit("https://sales.optimotion.in/auth/login")

    cy.get('input[type="tel"]').type("YOUR_MOBILE_NUMBER")

    cy.get('input[type="password"]').type("YOUR_PASSWORD")

    cy.contains("Login").click()

})