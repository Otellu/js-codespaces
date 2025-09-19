const axios = require("axios");
const { Order } = require("../models");

/**
 * Simulates a delivery update with a random delay between 5-10 seconds
 * @returns {Promise<void>}
 */
const simulateDeliveryUpdate = async (order_id) => {
  // Generate random delay between 5-10 seconds
  const delay = Math.floor(Math.random() * 6000) + 5000; // 5000-11000ms (5-11 seconds)

  // create a random order id
  const order = Order.findById(order_id);
  if (!order) {
    throw new Error("Order not found");
  }

  console.log(
    `Scheduling delivery update for order ${order.id} in ${
      delay / 1000
    } seconds...`
  );

  return new Promise((resolve) => {
    setTimeout(async () => {
      try {
        const payload = {
          event: "delivery.status_update",
          data: {
            orderId: order.id,
            status:
              order.status === "pending"
                ? "confirmed"
                : order.status === "confirmed"
                ? "preparing"
                : "out_for_delivery",
            timestamp: new Date().toISOString(),
          },
        };

        // Make the webhook call
        const port = process.env.PORT || 5000;
        axios.post(
          `http://localhost:${port}/api/webhook/delivery-update`,
          payload
        );

        console.log(
          `Delivery update sent for order ${order.id}. Status: delivered.`
        );
        resolve();
      } catch (error) {
        console.error(
          `Error sending delivery update for order ${order.id}:`,
          error.message
        );
        resolve(); // Still resolve to prevent unhandled promise rejection
      }
    }, delay);
  });
};

module.exports = {
  simulateDeliveryUpdate,
};
