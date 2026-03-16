const socket = io(); // Initialize socket.io for real-time communication

let currentBid = 0; // Variable to store the current highest bid
let auctionId = ''; // Variable to store the current auction ID

// Function to initialize the auction
function initAuction(id) {
    auctionId = id;
    socket.emit('joinAuction', auctionId); // Join the auction room
}

// Function to place a bid
function placeBid(amount) {
    if (amount > currentBid) {
        socket.emit('placeBid', { auctionId: auctionId, bidAmount: amount });
    } else {
        alert('Your bid must be higher than the current bid.');
    }
}

// Listen for bid updates from the server
socket.on('bidUpdate', (data) => {
    currentBid = data.newBid;
    document.getElementById('currentBid').innerText = `Current Bid: $${currentBid}`;
});

// Listen for auction end event
socket.on('auctionEnded', (winner) => {
    alert(`Auction ended! The winner is: ${winner}`);
});

// Function to handle VR interactions (to be implemented)
function handleVRInteraction() {
    // Logic for VR interactions goes here
}

// Initialize the auction when the page loads
window.onload = function() {
    const auctionIdFromUrl = new URLSearchParams(window.location.search).get('id');
    initAuction(auctionIdFromUrl);
};