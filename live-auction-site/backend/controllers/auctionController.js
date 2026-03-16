const Auction = require('../models/auction');
const User = require('../models/user');
const { calculateBarterValue } = require('../utils/security');

// Function to create a new auction
exports.createAuction = async (req, res) => {
    try {
        const auctionData = req.body;
        const newAuction = new Auction(auctionData);
        await newAuction.save();
        res.status(201).json(newAuction);
    } catch (error) {
        res.status(500).json({ message: 'Error creating auction', error });
    }
};

// Function to place a bid on an auction
exports.placeBid = async (req, res) => {
    try {
        const { auctionId, userId, bidAmount } = req.body;
        const auction = await Auction.findById(auctionId);
        
        if (!auction) {
            return res.status(404).json({ message: 'Auction not found' });
        }

        if (bidAmount <= auction.currentBid) {
            return res.status(400).json({ message: 'Bid must be higher than current bid' });
        }

        auction.currentBid = bidAmount;
        auction.bidderId = userId;
        await auction.save();

        // Notify all users about the new bid (implementation of real-time notification needed)
        // ...

        res.status(200).json(auction);
    } catch (error) {
        res.status(500).json({ message: 'Error placing bid', error });
    }
};

// Function to get auction details
exports.getAuctionDetails = async (req, res) => {
    try {
        const auctionId = req.params.id;
        const auction = await Auction.findById(auctionId).populate('bidderId');

        if (!auction) {
            return res.status(404).json({ message: 'Auction not found' });
        }

        res.status(200).json(auction);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving auction details', error });
    }
};

// Function to calculate barter value
exports.calculateBarter = async (req, res) => {
    try {
        const { image } = req.body; // Assume image is a base64 string
        const value = await calculateBarterValue(image);
        res.status(200).json({ value });
    } catch (error) {
        res.status(500).json({ message: 'Error calculating barter value', error });
    }
};