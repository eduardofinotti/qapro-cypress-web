Cypress.Commands.add("login", (email = "rafael@teste.com", password = "rafaelteste123") => {
  cy.visit("/login");
  cy.get("#user").type(email);
  cy.get("#password").type(password);
  cy.get("#btnLogin").click();
  cy.url().should("include", "/my-account");
});