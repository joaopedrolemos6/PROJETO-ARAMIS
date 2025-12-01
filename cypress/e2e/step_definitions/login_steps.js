import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";

// --- Contexto (Background) ---
Given("que estou na página de login do Sauce Demo", () => {
  cy.visit("/"); // Usa a baseUrl configurada no cypress.config.js
});

// --- Ações (When/E) ---
When("eu informar o usuário {string}", (usuario) => {
  // Busca o input de usuário e digita o valor vindo do .feature
  cy.get('[data-test="username"]').type(usuario);
});

When("informar a senha {string}", (senha) => {
  cy.get('[data-test="password"]').type(senha);
});

When("clicar no botão de login", () => {
  cy.get('[data-test="login-button"]').click();
});

// --- Validações (Then/Então) ---
Then("devo ser redirecionado para a página de produtos", () => {
  cy.url().should("include", "/inventory.html");
});

Then("devo ver o título {string}", (tituloEsperado) => {
  cy.get(".title").should("have.text", tituloEsperado);
});

Then("devo continuar na página de login do Sauce Demo", () => {
  // Verifica se o botão de login ainda existe na tela
  cy.get('[data-test="login-button"]').should("be.visible");
});

Then("devo ver a mensagem de erro {string}", (mensagemErro) => {
  cy.get('[data-test="error"]').should("contain.text", mensagemErro);
});