const express = require('express');
const router = express.Router();
const auctionController = require('../controllers/auctionController');

// Route to create a new auction
router.post('/create', auctionController.createAuction);

// Route to place a bid
router.post('/bid/:auctionId', auctionController.placeBid);

// Route to get auction details
router.get('/:auctionId', auctionController.getAuctionDetails);

// Route to get all active auctions
router.get('/', auctionController.getActiveAuctions);

module.exports = router;