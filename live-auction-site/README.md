# Live Auction Site

## Overview
This project is a live auction site where users can bid on items in real-time. The platform allows for a unique auction experience with features such as virtual reality (VR) interactions, instant bid updates, and a barter system for transactions.

## Features
- **Live Bidding**: Users can place bids on items, and the highest bidder wins. Bid updates are reflected in real-time across all users' screens.
- **Virtual Reality Environment**: Users can explore the auction items in a VR setting using Oculus headsets. They can interact with items, including the ability to pick them up and simulate dropping them to see if they break.
- **Barter System**: Users can trade items by uploading images, and the system will automatically calculate the equivalent value in auction items.
- **Anonymity**: User identities are kept confidential during the auction process to ensure fair bidding.

## Project Structure
```
live-auction-site
├── backend
│   ├── app.js
│   ├── routes
│   │   ├── auction.js
│   │   ├── user.js
│   │   └── barter.js
│   ├── controllers
│   │   ├── auctionController.js
│   │   ├── userController.js
│   │   └── barterController.js
│   ├── models
│   │   ├── auction.js
│   │   ├── user.js
│   │   └── barter.js
│   └── utils
│       └── security.js
├── frontend
│   ├── index.html
│   ├── vr
│   │   ├── vrScene.html
│   │   └── vrApp.js
│   ├── js
│   │   ├── main.js
│   │   ├── auction.js
│   │   └── barter.js
│   ├── css
│   │   └── styles.css
│   └── assets
│       └── models
│           └── vase.glb
├── public
│   └── uploads
│       └── README.md
├── package.json
└── README.md
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd live-auction-site
   ```
3. Install dependencies for both backend and frontend:
   ```
   npm install
   ```
4. Start the backend server:
   ```
   node backend/app.js
   ```
5. Open the frontend in a web browser:
   ```
   open frontend/index.html
   ```

## Usage
- Users can register and log in to participate in auctions.
- Navigate to the VR section to explore items in a virtual environment.
- Place bids on items and watch the auction in real-time.
- Use the barter system to trade items by uploading images.

## Contributing
Contributions are welcome! Please submit a pull request or open an issue for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.