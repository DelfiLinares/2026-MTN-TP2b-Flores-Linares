const mongoose = require('mongoose');

const auctionSchema = new mongoose.Schema({
    item: {
        type: String,
        required: true
    },
    highestBid: {
        type: Number,
        default: 0
    },
    highestBidder: {
        type: String,
        default: null
    },
    bids: [{
        bidder: {
            type: String,
            required: true
        },
        amount: {
            type: Number,
            required: true
        },
        timestamp: {
            type: Date,
            default: Date.now
        }
    }],
    endTime: {
        type: Date,
        required: true
    },
    isActive: {
        type: Boolean,
        default: true
    }
});

auctionSchema.methods.placeBid = function(bidder, amount) {
    if (amount > this.highestBid) {
        this.highestBid = amount;
        this.highestBidder = bidder;
        this.bids.push({ bidder, amount });
        return true;
    }
    return false;
};

auctionSchema.methods.closeAuction = function() {
    this.isActive = false;
};

const Auction = mongoose.model('Auction', auctionSchema);

module.exports = Auction;