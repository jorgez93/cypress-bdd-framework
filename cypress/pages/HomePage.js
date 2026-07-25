class HomePage {
  visit() {
    cy.visit('/');
  }

  selectCategory(categoryName) {
    cy.intercept('POST', '**/bycat').as('byCategory');

    cy.contains('a', categoryName)
      .should('be.visible')
      .click();

    cy.wait('@byCategory');

    cy.get('#tbodyid .card')
      .should('have.length.greaterThan', 0);
  }

  selectProduct(productName) {
    cy.contains('#tbodyid a', productName, { timeout: 10000 })
      .should('be.visible')
      .click();
  }

  goToCart() {
    cy.contains('a', 'Cart').click();
  }
}
export default new HomePage();