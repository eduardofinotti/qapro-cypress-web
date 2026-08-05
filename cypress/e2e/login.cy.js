import loginPage from "../support/pages/loginPage";

describe("Login", () => {
  beforeEach(() => {
    loginPage.visit();
  });

  it("01 - Login com sucesso", () => {
    loginPage.login({
      email: "rafael@teste.com",
      password: "rafaelteste123",
    });
    loginPage.assertLoggedIn();
  });

  it("02 - Login com email vazio", () => {
    loginPage.fillCredentials({ password: "rafaelteste123" });
    loginPage.submit();
    loginPage.assertErrorMessage("E-mail inválido.");
  });

  it("03 - Login com senha vazia", () => {
    loginPage.fillCredentials({ email: "rafael@teste.com" });
    loginPage.submit();
    loginPage.assertErrorMessage("Senha inválida.");
  });

  it("04 - Login com email inválido", () => {
    loginPage.fillCredentials({
      email: "rafael.com",
      password: "rafaelteste123",
    });
    loginPage.submit();
    loginPage.assertErrorMessage("E-mail inválido.");
  });

  it("05 - Login com senha inválida", () => {
    loginPage.fillCredentials({ email: "rafael@teste.com", password: "rafae" });
    loginPage.submit();
    loginPage.assertErrorMessage("Senha inválida.");
  });

  it("06 - Login com lembrar de mim marcado", () => {
    loginPage.fillCredentials({
      email: "rafael@teste.com",
      password: "rafaelteste123",
    });
    loginPage.checkRememberMe();
    loginPage.submit();
    loginPage.assertLoggedIn();
    loginPage.confirmAlert();
    loginPage.visit();
    loginPage.assertRememberedEmail("");
  });

  it("07 - Login com lembrar de mim marcado desmarcado", () => {
    loginPage.login({
      email: "rafael@teste.com",
      password: "rafaelteste123",
    });
    loginPage.assertLoggedIn();
    loginPage.confirmAlert();
    loginPage.visit();
    loginPage.assertRememberedEmail("");
  });

  it("08 - Lembrar de mim desmarcado por padrao", () => {
    cy.get("#materialUnchecked").should("not.be.checked");
  });

  it("09 - Botão Ainda não tem conta?", () => {
    loginPage.openRegister();
    loginPage.assertRegisterPage();
  });

  it("10 - Mascarar os caracteres no campo senha", () => {
    loginPage.fillCredentials({ password: "rafaelteste123" });
    loginPage.assertPasswordMasked();
  });
});
