/// <reference types="cypress"/>

describe("Comandos básicos", () => {
  it("Acessar uma URL", () => {
    cy.visit("https://automationpratice.com.br/login");
  });

  it("Encontrar um elemento", () => {
    cy.visit("https://automationpratice.com.br/login");

    // get()
    cy.get(".form-control");
    cy.get("#password");
    cy.get("#btnLogin");

    // find() - seleciona um elemento
    // diminuiu o escopo com o get()
    cy.get(".mc-form").find(".form-control");

    // contains() - seleciona um elemento por texto
    // diminuiu o escopo com o get()
    cy.get(".mc-form").contains("Send");
  });

  it("Preencher um campo", () => {
    cy.visit("https://automationpratice.com.br/login");
    cy.get("#user").type("edu@teste.com");
  });

  it("Click", () => {
    cy.visit("https://automationpratice.com.br/login");
    cy.get("#btnLogin").click();

    cy.get('[data-cy="meuid"]').click();
  });

  it("Select/Dropdown", () => {
    cy.visit("https://automationpratice.com.br/checkout-one");
    cy.get("#country").select(2);
  });

  it("Checkbox/Radio", () => {
    cy.visit("https://automationpratice.com.br/checkout-one");
    cy.get("#materialUnchecked").check();
    cy.get('#materialUnchecked').uncheck()
  });

  it.only("Validar um elemento", () => {
    cy.visit('https://automationpratice.com.br/login')
    
    cy.get('#createAccount')
        .should('be.visible')
        .should('have.text', 'Ainda não tem conta?')
  });
});
