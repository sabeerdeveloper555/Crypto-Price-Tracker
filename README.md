🚀 Crypto Price Tracker
A modern, responsive web application to track real-time cryptocurrency prices, built as part of the Full Stack Web Development Week 1 Task for Neurofive Solutions.

📌 Task Overview
The objective of this task was to consume a free public API and display the data with a focus on user experience and error handling.

Requirements Met:
✅ Fetch and display a list of items with visible loading and error states.
✅ Add a search/filter input that updates displayed results in real-time.
✅ Handle API call failures gracefully with a friendly, user-facing error message.
✅ Responsive UI built with Tailwind CSS.
✅ Deployed to production and code pushed to GitHub.

✨ Features
Live Crypto Data: Fetches real-time prices, 24-hour percentage changes, and market caps for the top 50 cryptocurrencies using the CoinGecko API.
Dynamic Search & Filter: Instantly filters cryptocurrencies by name or ticker symbol (e.g., BTC, Ethereum) as you type.
Robust State Management:
Displays a clean loading spinner while fetching data.
Shows a friendly, styled error message if the API fails or the user goes offline.
Dark / Light Mode Toggle: A seamless theme switcher with a custom Orange color palette, remembering the aesthetic vibe of Web3.
Responsive Design: Fully optimized for mobile, tablet, and desktop screens.
Custom Typography: Integrated Google Fonts (Montserrat) for a modern look.

🛠️ Tech Stack
Frontend: React.js (Vite)
Styling: Tailwind CSS
API: CoinGecko API (Free Public API)
Fonts: Google Fonts (Poppins)

⚙️ Getting Started (Run Locally)
To run this project on your local machine, follow these steps:

Prerequisites
Make sure you have Node.js and npm installed on your computer.

Installation

Clone the repository
bash
git clone https://github.com/your-username/your-repo-name.git

Navigate to the project directory
bash
cd neurofive-crypto

Install dependencies
bash
npm install

Start the development server
bash

npm run dev
Open http://localhost:5173 in your browser to view the application.

📝 API Reference
This project uses the free public API provided by CoinGecko.

Endpoint Used: /coins/markets
Example Call: https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1&sparkline=false

📄 License
This project is open source and available under the MIT License.

Developed by: Muhammad Sabeer Alam
Internee ID: NFS - 2607 - 0538
Program: Full Stack Web Development - Neurofive Solutions