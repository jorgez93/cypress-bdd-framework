import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import homePage from '../../pages/HomePage';
import productPage from '../../pages/ProductPage';
import cartPage from '../../pages/CartPage';

Given('the user selects the category {string} and adds {string} to the cart', (category, product) => {
  homePage.visit();
  homePage.selectCategory(category);
  homePage.selectProduct(product);
  productPage.addToCart();
});

Given('the user is on the shopping cart page', () => {
  homePage.goToCart();
  cartPage.verifyProductsInCart();
});

When(
  'the user completes the checkout form with name {string}, country {string}, city {string}, card {string}, month {string}, and year {string}',
  (name, country, city, card, month, year) => {
    cartPage.fillCheckoutForm(name, country, city, card, month, year);
  }
);

Then('the purchase completes successfully with the message {string}', (expectedMessage) => {
  cartPage.verifyPurchaseSuccess(expectedMessage);
});