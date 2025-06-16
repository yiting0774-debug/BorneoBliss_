// Mock ipay88 gateway
module.exports = {
  initiate: async (amount, orderId) => {
    console.log(`Initiating ipay88 for order ${orderId} with amount ${amount}.`);

    // Mock-up payments link
    return `https://ipay88.example.com/pay?id=${orderId}`;
  },
};

