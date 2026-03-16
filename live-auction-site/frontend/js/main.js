document.addEventListener('DOMContentLoaded', function() {
    const bidForm = document.getElementById('bid-form');
    const bidInput = document.getElementById('bid-input');
    const bidDisplay = document.getElementById('bid-display');
    const auctionId = bidForm.dataset.auctionId;

    // WebSocket connection for real-time bidding
    const socket = new WebSocket('ws://localhost:3000'); // Adjust the URL as needed

    socket.onmessage = function(event) {
        const data = JSON.parse(event.data);
        if (data.type === 'newBid') {
            updateBidDisplay(data.bid);
        }
    };

    bidForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const bidValue = bidInput.value;

        // Send bid to the server
        socket.send(JSON.stringify({
            type: 'placeBid',
            auctionId: auctionId,
            bid: bidValue
        }));

        bidInput.value = '';
    });

    function updateBidDisplay(bid) {
        bidDisplay.textContent = `Current Bid: $${bid}`;
    }

    // VR interaction setup
    const vrButton = document.getElementById('vr-button');
    vrButton.addEventListener('click', function() {
        // Logic to enter VR mode
        enterVR();
    });

    function enterVR() {
        // Placeholder for VR initialization code
        console.log('Entering VR mode...');
    }
});