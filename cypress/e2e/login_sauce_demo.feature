# language: pt
Funcionalidade: Login no Sauce Demo

  Como usuário do sistema Sauce Demo
  Quero acessar a aplicação com meu usuário e senha
  Para visualizar os produtos disponíveis

  Contexto:
    Dado que estou na página de login do Sauce Demo

  Cenário: Login com credenciais válidas
    Quando eu informar o usuário "standard_user"
    E informar a senha "secret_sauce"
    E clicar no botão de login
    Então devo ser redirecionado para a página de produtos
    E devo ver o título "Products"

  Cenário: Login com senha inválida
    Quando eu informar o usuário "standard_user"
    E informar a senha "senha_errada"
    E clicar no botão de login
    Então devo continuar na página de login do Sauce Demo
    E devo ver a mensagem de erro "Username and password do not match"