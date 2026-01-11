const amqp = require("amqplib");

let channel = null;

async function connectRabbitMQ() {
  try {
    const connection = await amqp.connect(
      process.env.RABBITMQ_URL || "amqp://localhost"
    );

    channel = await connection.createChannel();

    console.log("RabbitMQ user-service terhubung");

    return channel;
  } catch (err) {
    console.error("Gagal koneksi RabbitMQ user-service:", err.message);
    return null;
  }
}

async function consumeUserEvent() {
  if (!channel) return;

  const exchange = "auth_event";
  const queue = "user_service_queue";

  await channel.assertExchange(exchange, "fanout", { durable: true });
  const q = await channel.assertQueue(queue, { durable: true });

  await channel.bindQueue(q.queue, exchange, "");

  channel.consume(q.queue, (msg) => {
    if (!msg) return;

    const event = JSON.parse(msg.content.toString());

    if (event.type === "USER_CREATED") {
      console.log("Event USER_CREATED diterima:", event.payload);
      // nanti bisa simpan user profile ke MongoDB
    }

    channel.ack(msg);
  });
}

module.exports = {
  connectRabbitMQ,
  consumeUserEvent,
};
