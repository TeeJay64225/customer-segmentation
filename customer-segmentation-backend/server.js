const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const segmentRoutes = require('./routes/segments');
const campaignRoutes = require('./routes/campaigns');
const purchaseRoutes = require('./routes/purchases');
const paymentRoutes = require('./routes/payment');
const analyticsRoutes = require('./routes/analytics');
const purchaseHistoryRoutes = require('./routes/purchaseHistory');
const promotionsRoutes = require("./routes/promotions");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Register promotions API
app.use("/api/promotions", promotionsRoutes);
app.use('/api/purchase-history', purchaseHistoryRoutes);


app.use('/api/purchases', purchaseRoutes);
app.use('/api/payment', paymentRoutes);


app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/segments', segmentRoutes);
app.use('/api/campaigns', campaignRoutes);
app.use('/api/analytics', analyticsRoutes);


// DB and Server
mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log('MongoDB Connected');
  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
  });
});
