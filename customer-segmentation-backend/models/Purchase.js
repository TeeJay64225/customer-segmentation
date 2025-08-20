const mongoose = require('mongoose');

const purchaseSchema = new mongoose.Schema({
  customerId: String,
  invoiceNo: String,
  description: String,
  quantity: Number,
  price: Number,
  country: String,
  date: Date,
});

module.exports = mongoose.model('Purchase', purchaseSchema);
