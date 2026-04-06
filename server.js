const express = require("express");
const Razorpay = require("razorpay");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Razorpay with your Test Keys
const razorpay = new Razorpay({
  key_id: "rzp_test_SZu3Iz1wLvBFHQ", 
  key_secret: "PLuyL4d8lx4o53RmqL9RQtZq", 
});

// Route to create an order
app.post("/create-order", async (req, res) => {
  try {
    const { amount } = req.body;

    const options = {
      amount: amount * 100, // Amount must be in the smallest currency unit (paise). ₹500 = 50000 paise.
      currency: "INR",
      receipt: `receipt_${Date.now()}`, // Unique receipt ID
    };

    const order = await razorpay.orders.create(options);

    if (!order) {
      return res.status(500).send("Error creating order");
    }

    res.json(order);
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
