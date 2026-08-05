import registerPage from "../support/pages/registerPage";
import { faker } from "@faker-js/faker";

/// <reference types="cypress" />

describe("Cadastro usuário", () => {
  const user_data = require("../fixtures/edereco_login.json");

  beforeEach(() => {
    registerPage.visit();
  });

  it("Cadastro de usuário com nome vazio", () => {
    registerPage.fillForm({
      email: faker.internet.email(),
      password: faker.number.int(9999999),
    });
    registerPage.submit();
    registerPage.assertErrorMessage("O campo nome deve ser prenchido");
  });

  it("Cadastro de usuário com e-mail vazio", () => {
    registerPage.fillForm({
      name: user_data.name,
      password: user_data.password,
    });
    registerPage.submit();
    registerPage.assertErrorMessage(
      "O campo e-mail deve ser prenchido corretamente",
    );
  });

  it("Cadastro de usuário com e-mail inválido", () => {
    registerPage.fillForm({
      name: user_data.name,
      email: "emaillll",
      password: user_data.password,
    });
    registerPage.submit();
    registerPage.assertErrorMessage(
      "O campo e-mail deve ser prenchido corretamente",
    );
  });

  it("Cadastro de usuário com senha vazio", () => {
    registerPage.fillForm({
      name: user_data.name,
      email: user_data.email,
    });
    registerPage.submit();
    registerPage.assertErrorMessage(
      "O campo senha deve ter pelo menos 6 dígitos",
    );
  });

  it("Cadastro de usuário com senha inválida", () => {
    registerPage.fillForm({
      name: user_data.name,
      email: user_data.email,
      password: "12345",
    });
    registerPage.submit();
    registerPage.assertErrorMessage(
      "O campo senha deve ter pelo menos 6 dígitos",
    );
  });

   it("Cadastro de usuário com senha menor 6 digitos", () => {
    registerPage.fillForm({
      name: user_data.name,
      email: user_data.email,
      password: "123",
    });
    registerPage.submit();
    registerPage.assertErrorMessage(
      "O campo senha deve ter pelo menos 6 dígitos",
    );
  });

  it("Cadastro de usuário com sucesso", () => {
    const name = faker.person.fullName();

    registerPage.fillForm({
      name: name,
      email: faker.internet.email({ provider: "qazando.com" }),
      password: faker.number.int(99999999),
    });
    registerPage.submit();
    registerPage.assertSuccessMessage(name);
  });
});
