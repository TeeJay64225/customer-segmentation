const fs = require('fs');
const csv = require('csv-parser');
const mongoose = require('mongoose');
const Purchase = require('../models/Purchase');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI);

fs.createReadStream('dataset/OnlineRetail.csv')
  .pipe(csv())
  .on('data', async (row) => {
    if (row.CustomerID && row.InvoiceNo && row.Description && row.Quantity > 0) {
      await Purchase.create({
        customerId: row.CustomerID,
        invoiceNo: row.InvoiceNo,
        description: row.Description,
        quantity: parseInt(row.Quantity),
        price: parseFloat(row.UnitPrice),
        country: row.Country,
        date: new Date(row.InvoiceDate),
      });
    }
  })
  .on('end', () => {
    console.log('CSV Imported');
    mongoose.disconnect();
  });
