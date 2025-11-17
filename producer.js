import amqp from "amqplib";

async function send() {
  const connection = await amqp.connect("amqp://localhost:5672");
  const channel = await connection.createChannel();

  const queue = "tasks";
  const msg = "Hello RabbitMQ!";

  await channel.assertQueue(queue);
  channel.sendToQueue(queue, Buffer.from(msg));

  console.log("Message sent!");
  await channel.close();
  await connection.close();
}

send();

const id = new Date().toLocaleString()
const obj = { name: 'max' }