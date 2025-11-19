const express = require('express');
const amqp = require('amqplib');

const app = express();
const PORT = 5000;

const RABBITMQ_HOST = 'amqp://myuser:secret@localhost:5672';
const EXCHANGE_NAME = 'example.direct.exchange';
const QUEUE_NAME = 'example.direct.queue';
const ROUTING_KEY = 'example.routing.key';

let pedidos = [];

async function consume() 
{
  const connection = await amqp.connect(RABBITMQ_HOST);
  const channel = await connection.createChannel();
  await channel.assertExchange(EXCHANGE_NAME, 'direct', { durable: true });
  await channel.assertQueue(QUEUE_NAME, { durable: true });
  await channel.bindQueue(QUEUE_NAME, EXCHANGE_NAME, ROUTING_KEY);

  channel.consume(QUEUE_NAME, (msg) => 
{
    if (msg !== null) {
      const pedido = JSON.parse(msg.content.toString());
      pedidos.push(pedido);
      if (pedidos.length > 10) pedidos.shift();
      console.log('📥 Pedido recebido:', pedido);
      channel.ack(msg);
    }
  });
}

app.get('/', (req, res) => {
  const html = `
  <html>
    <head>
      <title>Pedidos na Fila</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f8f4e3; color: #333; margin: 0; padding: 0; }
        h1 { text-align: center; color: #d35400; padding: 20px 0; background: #ffeaa7; margin: 0; box-shadow: 0 2px 5px rgba(0,0,0,0.2); }
        ul { list-style: none; padding: 0; max-width: 700px; margin: 20px auto; }
        li { 
          background: #e74c3c; 
          color: #fff; 
          margin: 10px 0; 
          padding: 15px 20px; 
          border-radius: 10px; 
          display: flex; 
          justify-content: space-between; 
          font-size: 18px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
          transition: transform 0.2s;
        }
        li:hover { transform: scale(1.02); }
        span { font-weight: bold; color: #ffeaa7; }
      </style>
      <meta http-equiv="refresh" content="30">
    </head>
    <body>
      <h1>Pedidos na Fila</h1>
      <ul>
        ${pedidos.map(p => `
          <li>
            <span>Cliente:</span> ${p.cliente} 
            <span>Item:</span> ${p.item} 
            <span>Qtd:</span> ${p.quantidade}
          </li>
        `).join('')}
      </ul>
    </body>
  </html>
  `;
  res.send(html);
});

app.get('/pedidos-json', (req, res) => {
  res.json(pedidos);
});

app.listen(PORT, () => 
{
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  consume();
});
