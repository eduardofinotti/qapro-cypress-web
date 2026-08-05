const registerPage = {
  visit() {
    cy.visit("/register");
  },

  fillForm({ name = "", email = "", password = "" } = {}) {
    cy.get("#user").clear();
    if (name !== "") {
      cy.get("#user").type(name);
    }

    cy.get("#email").clear();
    if (email !== "") {
      cy.get("#email").type(email);
    }

    cy.get("#password").clear();
    if (password !== "") {
      cy.get("#password").type(password);
    }
  },

  submit() {
    cy.get("#btnRegister").click();
  },

  assertErrorMessage(message) {
    cy.get(".errorLabel").should("have.text", message);
  },

  assertSuccessMessage(name) {
    cy.get("#swal2-title").should("have.text", "Cadastro realizado!");
    cy.get("#swal2-html-container").should("have.text", `Bem-vindo ${name}`);
  },
};

export default registerPage;
