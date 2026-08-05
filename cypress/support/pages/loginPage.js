const loginPage = {
  visit() {
    cy.visit("/login");
  },

  fillCredentials({ email = "", password = "" } = {}) {
    cy.get("#user").clear();
    if (email !== "") {
      cy.get("#user").type(email);
    }

    cy.get("#password").clear();
    if (password !== "") {
      cy.get("#password").type(password);
    }
  },

  submit() {
    cy.get("#btnLogin").click();
  },

  login({ email = "rafael@teste.com", password = "rafaelteste123" } = {}) {
    this.visit();
    this.fillCredentials({ email, password });
    this.submit();
  },

  assertLoggedIn() {
    cy.url().should("include", "/my-account");
  },

  assertErrorMessage(message) {
    cy.get(".invalid_input").should("be.visible").and("contain", message);
  },

  checkRememberMe() {
    cy.get("#materialUnchecked").check();
  },

  confirmAlert() {
    cy.get(".swal2-confirm").click();
  },

  assertRememberedEmail(email) {
    cy.get("#user").should("have.value", email);
  },

  assertPasswordMasked() {
    cy.get("#password").should("have.attr", "type", "password");
  },

  openRegister() {
    cy.get("#createAccount").click();
  },

  assertRegisterPage() {
    cy.url().should("include", "/register");
  },
};

export default loginPage;
