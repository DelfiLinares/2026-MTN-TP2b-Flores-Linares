const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    isAnonymous: {
        type: Boolean,
        default: true
    }
});

userSchema.methods.setPassword = function(password) {
    this.password = password; // Ideally, you would hash the password here
};

userSchema.methods.isValidPassword = function(password) {
    return this.password === password; // Ideally, you would compare hashed passwords here
};

const User = mongoose.model('User', userSchema);

module.exports = User;