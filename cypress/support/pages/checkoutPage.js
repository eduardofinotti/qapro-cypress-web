import billingData from "../../fixtures/billingData.json";

const checkoutPage = {
  visit() {
    cy.visit("/checkout-one");
  },

  fillBillingInfo(overrides = {}) {
    const data = {
      ...billingData,
      ...overrides,
    };

    cy.get("#fname").clear().type(data.firstName);
    cy.get("#lname").clear().type(data.lastName);
    cy.get("#cname").clear().type(data.company);
    cy.get("#email").clear().type(data.email);
    cy.get("#country").select(data.country);
    cy.get("#city").select(data.city);
    cy.get("#zip").clear().type(data.zip);
    cy.get("#faddress").clear().type(data.address);
    cy.get("#messages").clear().type(data.notes);

    if (data.acceptTerms) {
      cy.get("#materialUnchecked").click();
    }
  },

  submitBilling() {
    cy.get(".checkout-area-bg > .theme-btn-one").click();
  },

  confirmOrder() {
    cy.get(":nth-child(2) > :nth-child(2) > .theme-btn-one").click();
  },

  selectPayment(method) {
    if (method === "mobile") {
      cy.get('#headingTwo > .collapsed > [name="payment"]').click();
      return;
    }

    if (method === "paypal") {
      cy.get("#headingThree > .collapsed > label").click();
    }
  },

  assertBillingSuccess() {
    cy.contains("Billings Information registred with success!").should(
      "be.visible",
    );
  },

  assertOrderSuccess() {
    cy.contains("Congrats! Your order was created with sucess!").should(
      "be.visible",
    );
  },

  assertValidationError(message) {
    cy.get("#errorMessageFirstName").should("contain", message);
  },
};

export default checkoutPage;
