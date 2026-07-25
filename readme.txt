========================================================================
            QA AUTOMATION SUITE: DEMOBLAZE E2E & PETSTORE API
========================================================================

DESCRIPCIÓN DEL PROYECTO:
-------------------------
Este proyecto implementa un framework integral de automatización de pruebas 
que abarca tanto la capa de interfaz de usuario (E2E Web) como la capa de 
servicios backend (API REST):

1. UI Web (Demoblaze): Prueba E2E del flujo de compra en https://www.demoblaze.com/ 
   utilizando el patrón Page Object Model (POM) integrado con BDD.
2. REST API (Swagger PetStore): Prueba automatizada del ciclo de vida CRUD de la 
   entidad User en https://petstore.swagger.io/ (Creación, Consulta, Edición y Eliminación).

ARQUITECTURA DEL PROYECTO:
--------------------------
cypress-bdd/
│
├── cypress/
│   ├── e2e/
│   │   ├── features/
│   │   │   ├── purchase.feature       # Escenarios BDD UI (Flujo de compra)
│   │   │   └── petstore_user.feature  # Escenarios BDD API REST (CRUD Usuario)
│   │   │
│   │   └── step_definitions/
│   │       ├── purchase.steps.js      # Step Definitions para la UI Web
│   │       └── petstore.steps.js      # Step Definitions para peticiones HTTP/API
│   │
│   ├── pages/                         # Patrón Page Object Model (POM)
│   │   ├── HomePage.js                # Interacciones con portada y categorías
│   │   ├── ProductPage.js             # Interacciones con detalle del producto
│   │   └── CartPage.js                # Interacciones con carrito y modal de orden
│   │
│   └── support/
│       ├── commands.js
│       └── e2e.js
│
├── cypress.config.js                  # Configuración principal de Cypress y Esbuild
├── package.json                       # Dependencias y scripts del proyecto
├── conclusions.txt                    # Conclusiones y hallazgos de las pruebas
└── README.txt                         # Documentación del proyecto

REQUISITOS PREVIOS:
-------------------
- Node.js (Versión 18 o superior recomendada)
- NPM (Incluido con Node.js)

INSTALACIÓN DE DEPENDENCIAS:
----------------------------
Abre la terminal en la raíz del proyecto y ejecuta:
  npm install

COMANDOS DE EJECUCIÓN:
----------------------

1. Modo Interactivo (Cypress UI):
   npx cypress open
   - Seleccionar "E2E Testing".
   - Elegir el navegador deseado (Electron o Chrome).
   - Seleccionar cualquier archivo de prueba (.feature) para ejecutarlo de forma gráfica:
     * purchase.feature (Prueba de interfaz de usuario)
     * petstore_user.feature (Prueba de servicios API REST)

2. Modo Consola (Headless / Suite Completa):
   npx cypress run
   - Ejecuta todos los escenarios (.feature) en segundo plano e imprime reporte en terminal.

3. Ejecución de un Feature Específico en Consola:
   - Para ejecutar únicamente la prueba UI:
     npx cypress run --spec "cypress/e2e/features/purchase.feature"

   - Para ejecutar únicamente las pruebas de la API REST:
     npx cypress run --spec "cypress/e2e/features/petstore_user.feature"