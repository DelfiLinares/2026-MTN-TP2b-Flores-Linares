const express = require('express');
const mongoose = require('mongoose');
const auctionRoutes = require('./routes/auction');
const userRoutes = require('./routes/user');
const barterRoutes = require('./routes/barter');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database connection
mongoose.connect('mongodb://localhost/live_auction', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/auction', auctionRoutes);
app.use('/api/user', userRoutes);
app.use('/api/barter', barterRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});