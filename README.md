# BookMyShow Clone 🍿🎟️

A full-stack movie ticket booking web application built with React and Node.js. This project replicates the core functionality of BookMyShow, allowing users to browse movies, select seating tiers, and complete mock transactions using the Razorpay payment gateway.

## ✨ Features

* **Movie Browsing:** Fetch and display movies (Top Rated, Now Playing) using the TMDB API.
* **Interactive UI:** Clean, responsive design built with Tailwind CSS v3.
* **Dynamic Booking Modal:** Users can select different ticket tiers (Classic, Prime, Recliner) with dynamic pricing.
* **Payment Integration:** Fully functional test-mode payment flow using Razorpay.
* **Full-Stack Architecture:** Independent React frontend communicating with a dedicated Node.js/Express backend.

## 🛠️ Tech Stack

**Frontend:**
* React.js
* Tailwind CSS v3
* Axios (for API requests)
* React Router DOM (for navigation)
* React Icons

**Backend:**
* Node.js
* Express.js
* Razorpay Node SDK
* CORS
* dotenv (for environment variables)

## 📁 Project Structure

Ensure your project files are organized exactly like this for both servers to run smoothly without port collisions:

```text
book-my-show-clone/
├── node_modules/
├── public/
├── src/                  # ALL React frontend code goes here
│   ├── components/
│   ├── pages/
│   ├── App.js
│   └── index.js
├── .env                  # Store your secret API keys here
├── package.json
├── server.js             # The Node.js backend server (MUST be outside src)
└── tailwind.config.js

 ## 🚀 Installation & Setup
 

