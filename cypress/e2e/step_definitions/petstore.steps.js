import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

const API_BASE_URL = 'https://petstore.swagger.io/v2/user';

// 1. Crear un usuario
Given(
  'I create a new user with username {string}, firstName {string}, lastName {string}, email {string}, and password {string}',
  (username, firstName, lastName, email, password) => {
    cy.request({
      method: 'POST',
      url: API_BASE_URL,
      body: {
        id: Math.floor(Math.random() * 100000),
        username: username,
        firstName: firstName,
        lastName: lastName,
        email: email,
        password: password,
        phone: '1234567890',
        userStatus: 1
      }
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.code).to.eq(200);
    });
  }
);

// 2. Buscar el usuario creado
Then('the user created with username {string} should exist', (username) => {
  cy.request({
    method: 'GET',
    url: `${API_BASE_URL}/${username}`
  }).then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body.username).to.eq(username);
  });
});

// 3. Actualizar el nombre y el correo del usuario
When(
  'I update the user {string} with new firstName {string} and email {string}',
  (username, newFirstName, newEmail) => {
    // Primero obtenemos los datos actuales para mantener los campos que no cambian
    cy.request('GET', `${API_BASE_URL}/${username}`).then((getUserResponse) => {
      const currentUser = getUserResponse.body;

      cy.request({
        method: 'PUT',
        url: `${API_BASE_URL}/${username}`,
        body: {
          ...currentUser,
          firstName: newFirstName,
          email: newEmail
        }
      }).then((response) => {
        expect(response.status).to.eq(200);
      });
    });
  }
);

// 4. Buscar el usuario actualizado
Then(
  'the user {string} should reflect the updated firstName {string} and email {string}',
  (username, newFirstName, newEmail) => {
    cy.request({
      method: 'GET',
      url: `${API_BASE_URL}/${username}`
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.firstName).to.eq(newFirstName);
      expect(response.body.email).to.eq(newEmail);
    });
  }
);

// 5. Eliminar el usuario
When('I delete the user {string}', (username) => {
  cy.request({
    method: 'DELETE',
    url: `${API_BASE_URL}/${username}`
  }).then((response) => {
    expect(response.status).to.eq(200);
  });
});

// Confirmar que ya no existe (404)
Then('the user {string} should no longer exist', (username) => {
  cy.request({
    method: 'GET',
    url: `${API_BASE_URL}/${username}`,
    failOnStatusCode: false // Evita que Cypress falle la prueba al recibir un 404 intencional
  }).then((response) => {
    expect(response.status).to.eq(404);
  });
});