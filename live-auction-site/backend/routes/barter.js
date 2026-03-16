const express = require('express');
const router = express.Router();
const barterController = require('../controllers/barterController');

// Route to upload an image for barter
router.post('/upload', barterController.uploadImage);

// Route to calculate the value of an item based on the uploaded image
router.post('/calculate-value', barterController.calculateValue);

module.exports = router;