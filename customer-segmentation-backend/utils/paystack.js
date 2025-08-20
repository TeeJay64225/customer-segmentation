//customer-segementation-backend/utils/paystack.js
const axios = require('axios');

exports.initiatePayment = async (email, amount) => {
  const res = await axios.post('https://api.paystack.co/transaction/initialize', {
    email,
    amount: amount * 100,
  }, {
    headers: {
      Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
    },
  });

  return res.data;
};
