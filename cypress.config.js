const { defineConfig } = require('cypress');
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');
// Importación correcta con la función oficial
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor');
const createEsbuildPlugin = require('@badeball/cypress-cucumber-preprocessor/esbuild').createEsbuildPlugin;

module.exports = defineConfig({
  e2e: {
    chromeWebSecurity: false,
    async setupNodeEvents(on, config) {
      // Flags para prevenir bloqueos de Kaspersky y del proxy interactivo
      on('before:browser:launch', (browser = {}, launchOptions) => {
        if (browser.family === 'chromium' && browser.name !== 'electron') {
          launchOptions.args.push('--disable-web-security');
          launchOptions.args.push('--allow-running-insecure-content');
          launchOptions.args.push('--ignore-certificate-errors');
        }
        return launchOptions;
      });

      // Inicialización correcta del plugin de Cucumber
      await addCucumberPreprocessorPlugin(on, config);

      // Empaquetador con esbuild
      const bundler = createBundler({
        plugins: [createEsbuildPlugin(config)],
      });

      on('file:preprocessor', bundler);

      return config;
    },
    specPattern: 'cypress/e2e/features/*.feature',
    baseUrl: 'https://www.demoblaze.com',
     defaultCommandTimeout: 10000,
  },
});