# 📚 Luny Biblioteca

> Sistema web simples e intuitivo para cadastro de usuários e gerenciamento de acervo de livros.

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Páginas do Sistema](#-páginas-do-sistema)
- [Funcionalidades e Diferenciais](#-funcionalidades-e-diferenciais)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Como Executar o Projeto](#-como-executar-o-projeto)
- [Estrutura de Arquivos](#-estrutura-de-arquivos)

---

## 💻 Sobre o Projeto

O **Luny Biblioteca** é um sistema de gerenciamento focado em bibliotecas. Ele permite o fluxo completo desde o cadastro de um novo leitor (com validações de endereço e documentos), o processo de login no sistema, até a catalogação de novos livros para o acervo.

O projeto foi construído puramente com tecnologias web nativas, focado em performance, sem a necessidade de instalar frameworks pesados.

---

## 🖥️ Páginas do Sistema

O sistema é composto por 3 telas principais interconectadas por um menu de navegação:

1. **Login (`login.html`):** Tela inicial de acesso para o sistema da biblioteca.
2. **Cadastrar Usuário (`usuario.html`):** Formulário completo para novos leitores, coletando dados pessoais e endereço.
3. **Cadastrar Livros (`livro.html`):** Tela restrita para adicionar novos títulos ao acervo (Nome, Autor, Editora e Ano de publicação).

---

## ✨ Funcionalidades e Diferenciais

* **Máscaras de Input Inteligentes:** O JavaScript formata automaticamente o que o usuário digita em tempo real para os campos de:
  * **CPF:** Formato `000.000.000-00`
  * **Telefone:** Formato `(00) 00000-0000`
  * **CEP:** Formato `00000-000`
* **Validação Nativa:** Inputs obrigatórios (`required`) e limites inteligentes, como a senha exigindo o mínimo de 8 caracteres e o ano do livro limitado até o ano atual.
* **Navegação Fluida:** Redirecionamento automático entre as telas após a conclusão dos cadastros ou login.

---