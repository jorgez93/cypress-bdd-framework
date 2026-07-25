class ProductPage {
  addToCart() {
    // Acepta la alerta del navegador automáticamente
    cy.on('window:alert', () => true);

    // Da clic en "Add to cart"
    cy.contains('a', 'Add to cart', { timeout: 10000 }).click();
  }
}

export default new ProductPage();