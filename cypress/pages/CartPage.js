class CartPage {
  verifyProductsInCart() {
    cy.get('#tbodyid tr', { timeout: 10000 }).should('have.length.at.least', 1);
  }

  clickPlaceOrder() {
    cy.contains('button', 'Place Order').click({ force: true });
    cy.get('#orderModal').should('be.visible');
  }

  fillCheckoutForm(name, country, city, card, month, year) {
    this.clickPlaceOrder();

    // Llenar todos los campos recibidos por parámetro
    if (name) cy.get('#name').type(name, { force: true });
    if (country) cy.get('#country').type(country, { force: true });
    if (city) cy.get('#city').type(city, { force: true });
    if (card) cy.get('#card').type(card, { force: true });
    if (month) cy.get('#month').type(month, { force: true });
    if (year) cy.get('#year').type(year, { force: true });

    cy.contains('button', 'Purchase').click({ force: true });
  }

  verifyPurchaseSuccess(expectedMessage) {
    cy.get('.sweet-alert').should('be.visible');
    cy.get('.sweet-alert h2').should('contain.text', expectedMessage);
    cy.contains('button', 'OK').click({ force: true });
  }
}

export default new CartPage();