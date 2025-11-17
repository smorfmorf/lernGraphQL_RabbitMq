import amqp from "amqplib";

async function receive() {
  const connection = await amqp.connect("amqp://localhost:5672");
  const channel = await connection.createChannel();

  const queue = "tasks";
  await channel.assertQueue(queue);

  console.log("Waiting for messages...");

  channel.consume(queue, (message) => {
    console.log("Received:", message.content.toString());
    channel.ack(message);
  });
}

receive();