import checkoutPage from "../support/pages/checkoutPage";

// @type cypress
describe("Checkout", () => {
  beforeEach(() => {
    cy.login();
    checkoutPage.visit();
  });

  it("01 - Deve realizar o check out com sucesso - Direct Bank Transfer", () => {
    checkoutPage.fillBillingInfo();
    checkoutPage.submitBilling();
    checkoutPage.assertBillingSuccess();
    checkoutPage.confirmOrder();
    checkoutPage.assertOrderSuccess();
  });

  it("02 - Deve realizar o check out com sucesso - Mobile Banking", () => {
    checkoutPage.fillBillingInfo();
    checkoutPage.submitBilling();
    checkoutPage.assertBillingSuccess();
    checkoutPage.selectPayment("mobile");
    checkoutPage.confirmOrder();
    checkoutPage.assertOrderSuccess();
  });

  it("03 - Deve realizar o check out com sucesso - Paypal", () => {
    checkoutPage.fillBillingInfo();
    checkoutPage.submitBilling();
    checkoutPage.assertBillingSuccess();
    checkoutPage.selectPayment("paypal");
    checkoutPage.confirmOrder();
    checkoutPage.assertOrderSuccess();
  });

  it("04 - Deve validar obrigadoriedade dos campos - Nome", () => {
    checkoutPage.fillBillingInfo({ firstName: "" });
    checkoutPage.submitBilling();
    checkoutPage.assertValidationError("O campo First Name deve ser prenchido");
  });

  it("05 - Deve validar obrigadoriedade dos campos - Sobrenome", () => {
    checkoutPage.fillBillingInfo({ lastName: "" });
    checkoutPage.submitBilling();
    checkoutPage.assertValidationError("O campo Last Name deve ser prenchido");
  });

  it("06 - Deve validar obrigadoriedade dos campos - Company Name", () => {
    checkoutPage.fillBillingInfo({ company: "" });
    checkoutPage.submitBilling();
    checkoutPage.assertValidationError("O campo Company deve ser prenchido");
  });

  it("07 - Deve validar obrigadoriedade dos campos - Email", () => {
    checkoutPage.fillBillingInfo({ email: "" });
    checkoutPage.submitBilling();
    checkoutPage.assertValidationError("O campo E-mail deve ser prenchido ou é inválido");
  });

  it("08 - Deve validar obrigadoriedade dos campos - País", () => {
    checkoutPage.fillBillingInfo({ country: "" });
    checkoutPage.submitBilling();
    checkoutPage.assertValidationError("O campo Country deve ser prenchido");
  });

  it("09 - Deve validar obrigadoriedade dos campos - State/City", () => {
    checkoutPage.fillBillingInfo({ city: "" });
    checkoutPage.submitBilling();
    checkoutPage.assertValidationError("O campo City deve ser prenchido");
  });

  it("10 - Deve validar obrigadoriedade dos campos - Zip Code", () => {
    checkoutPage.fillBillingInfo({ zip: "" });
    checkoutPage.submitBilling();
    checkoutPage.assertValidationError("O campo Zip Code deve ser prenchido");
  });

  it("11 - Deve validar obrigatoriedade dos campos - Full Adress", () => {
    checkoutPage.fillBillingInfo({ address: "" });
    checkoutPage.submitBilling();
    checkoutPage.assertValidationError("O campo Address deve ser prenchido");
  });

  it("12 - Deve validar obrigadoriedade dos campos - Additional Notes", () => {
    checkoutPage.fillBillingInfo({ notes: "" });
    checkoutPage.submitBilling();
    checkoutPage.assertValidationError("O campo Additional Notes deve ser prenchido");
  });

  it("13 - Não deve aceitar email com formato inválido - Sem @", () => {
    checkoutPage.fillBillingInfo({ email: "rafael.com" });
    checkoutPage.submitBilling();
    checkoutPage.assertValidationError("O campo E-mail deve ser prenchido ou é inválido");
  });

  it("14 - Não deve aceitar email com formato inválido - Sem . no domíno", () => {
    checkoutPage.fillBillingInfo({ email: "rafael@teste" });
    checkoutPage.submitBilling();
    checkoutPage.assertValidationError("O campo E-mail deve ser prenchido ou é inválido");
  });
});
