# Sistema de Envio de Pedidos - Fast Food

## Integrante
- Ana Claudia Ferreira da Silva - RA: 01241068

## Descrição do Sistema
Este projeto consiste em um sistema de envio de pedidos de fast food, com comunicação via RabbitMQ entre duas aplicações:

- Produtor: desenvolvido em Java Spring Boot, com endpoint POST para enviar pedidos.  
- Consumidor: desenvolvido em Node.js, com interface HTML/CSS para visualizar os pedidos recebidos em tempo real.  

O Docker Compose, configurado no arquivo `compose.yaml` dentro do projeto Spring Boot, inicializa automaticamente o RabbitMQ quando a aplicação Spring Boot é iniciada.

## Como Rodar o Projeto

1. Baixar as 2 aplicações (`produtor-springboot` e `consumidor-node`).  

2. Instalar dependências do back-end (Spring Boot):  
cd produtor-springboot
mvn clean install

3. Instalar dependências do front-end (Node.js):  
cd consumidor-node
npm install

4. Inicializar o Spring Boot, que automaticamente inicializa o RabbitMQ via Docker Compose:  
cd produtor-springboot
mvn spring-boot:run ou via IDE (IntelliJ, Eclipse, etc).  

5. Rodar o consumidor Node.js:  
cd consumidor-node
node index.js

## Como Testar a Aplicação

### Enviar pedidos
Enviar um POST para o endpoint do Spring Boot:

- URL: `http://localhost:8080/pedidos`  
- Método: POST  
- Headers: `Content-Type: application/json`  
- Exemplo de JSON:
{
"cliente": "Jasmin",
"item": "Hamburguer",
"quantidade": 1
}

### Visualizar pedidos
- Front-end (HTML/CSS):  
  Abra no navegador: `http://localhost:5000`  
  - A tela recarrega a cada 30 segundos e exibe os últimos pedidos recebidos em uma lista estilizada.

- RabbitMQ (opcional):  
  Painel de administração: `http://localhost:15672`  
  - Usuário: `myuser`  
  - Senha: `secret`  
  - Permite visualizar as filas, exchanges e mensagens.

## Observações

- O front-end exibe apenas os últimos 10 pedidos recebidos.  