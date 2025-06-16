// Mock Maybank gateway
module.exports = {
  initiate: async (amount, orderId) => {
    console.log(`Initiating Maybank for order ${orderId}.`);

    return `https://maybank.example.com/pay?id=${orderId}`;
  },
};

