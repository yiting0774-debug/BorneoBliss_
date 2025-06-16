// Mock SenangPay gateway
module.exports = {
  initiate: async (amount, orderId) => {
    console.log(`Initiating SenangPay for order ${orderId}.`);

    return `https://senangpay.example.com/pay?id=${orderId}`;
  },
};

