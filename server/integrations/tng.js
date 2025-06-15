// Mock TNG payments
function createOrder({ bookingId, amount }) {
    // normally you'd call TNG API here
    return `https://sandbox-tng-payment.com/?bookingId=${bookingId}&amount=${amount}`;
}

module.exports = { createOrder };
