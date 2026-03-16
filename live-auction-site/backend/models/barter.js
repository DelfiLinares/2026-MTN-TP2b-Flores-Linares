const mongoose = require('mongoose');

const barterSchema = new mongoose.Schema({
    itemName: {
        type: String,
        required: true
    },
    itemImage: {
        type: String,
        required: true
    },
    itemValue: {
        type: Number,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

barterSchema.methods.calculateValue = function() {
    // Logic to calculate the value of the item based on its properties
    // This is a placeholder for the actual implementation
    return this.itemValue;
};

const Barter = mongoose.model('Barter', barterSchema);

module.exports = Barter;