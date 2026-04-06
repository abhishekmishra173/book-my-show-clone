import React, { useState } from "react";
import { FaTimes, FaRegCircle } from "react-icons/fa";
import { RiMovie2Line } from "react-icons/ri";

const PaymentModal = ({ isOpen, setIsOpen, movie }) => {
  const [selectedPrice, setSelectedPrice] = useState(250);
  const [isProcessing, setIsProcessing] = useState(false); // New state for loading

  // If the modal shouldn't be open, don't render anything
  if (!isOpen) return null;

  const formatRuntime = (minutes) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}h ${m}m`;
  };

  // 1. Helper to load the Razorpay SDK
  const loadScript = (src) => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // 2. The function triggered by the "Proceed to Pay" button
  const handlePayment = async () => {
    setIsProcessing(true);
    const res = await loadScript(
      "https://checkout.razorpay.com/v1/checkout.js",
    );

    if (!res) {
      alert("Razorpay SDK failed to load. Are you online?");
      setIsProcessing(false);
      return;
    }

    try {
      
      const response = await fetch("http://localhost:5000/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: selectedPrice }),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();

      // 4. Configure Razorpay interface
      const options = {
        key: "rzp_test_SZu3Iz1wLvBFHQ", // 
        amount: data.amount,
        currency: data.currency,
        name: "BookMyShow Clone",
        description: `Ticket Booking for ${movie.title}`,
        image:
          "https://www.logoshape.com/wp-content/uploads/2025/08/bookmyshow-svg-logo_logoshape.png",
        order_id: data.id,
        handler: function (response) {
          // 5. Success Handler
          alert(
            `Success! Booked ${movie.title}. Payment ID: ${response.razorpay_payment_id}`,
          );
          setIsOpen(false); 
        },
        prefill: {
          name: "Guest User",
          email: "guest@example.com",
          contact: "9999999999",
        },
        theme: {
          color: "#ef4444", 
        },
      };

      const paymentObject = new window.Razorpay(options);

      
      paymentObject.on("payment.failed", function (response) {
        alert("Payment Failed. Please try again.");
      });

      paymentObject.open();
    } catch (error) {
      console.error("Error initiating payment:", error);
      alert("Could not connect to the server. Is your backend running?");
    } finally {
      setIsProcessing(false); // 
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden relative shadow-2xl animate-in fade-in zoom-in duration-300">
        {/* Header */}
        <div className="bg-gray-900 text-white p-6 flex justify-between items-center">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <RiMovie2Line className="text-red-500" /> Checkout
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="hover:text-red-500 transition"
            disabled={isProcessing} // Prevent closing while processing
          >
            <FaTimes size={20} />
          </button>
        </div>

        {/* Movie Summary */}
        <div className="p-6 border-b border-gray-100 flex gap-4">
          <img
            src={`https://image.tmdb.org/t/p/w154${movie.poster_path}`}
            className="w-20 rounded-md shadow-sm"
            alt={movie.title}
          />
          <div>
            <h3 className="font-bold text-lg leading-tight">{movie.title}</h3>
            <p className="text-xs text-gray-500 mt-1 uppercase font-bold tracking-wider">
              {movie.original_language} • 2D • {formatRuntime(movie.runtime)}
            </p>
          </div>
        </div>

        {/* Price Selection */}
        <div className="p-6 bg-gray-50">
          <p className="text-xs font-bold text-gray-400 mb-4 uppercase tracking-widest">
            Select Ticket Type
          </p>
          <div className="space-y-3">
            {[
              { label: "Classic", price: 250, desc: "Standard Seating" },
              { label: "Prime", price: 450, desc: "Middle Row Comfort" },
              { label: "Recliner", price: 750, desc: "Luxury Experience" },
            ].map((tier) => (
              <div
                key={tier.label}
                onClick={() => !isProcessing && setSelectedPrice(tier.price)}
                className={`flex items-center justify-between p-4 rounded-xl border-2 transition ${
                  isProcessing
                    ? "cursor-not-allowed opacity-70"
                    : "cursor-pointer hover:border-gray-200"
                } ${
                  selectedPrice === tier.price
                    ? "border-red-500 bg-red-50"
                    : "border-white bg-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <FaRegCircle
                    className={
                      selectedPrice === tier.price
                        ? "text-red-500"
                        : "text-gray-300"
                    }
                  />
                  <div>
                    <p className="font-bold text-gray-800">{tier.label}</p>
                    <p className="text-[10px] text-gray-400">{tier.desc}</p>
                  </div>
                </div>
                <span className="font-bold text-gray-900">₹{tier.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Final Pay Button */}
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-500 font-medium">Total Amount</span>
            <span className="text-2xl font-black text-gray-900">
              ₹{selectedPrice}
            </span>
          </div>
          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className={`w-full text-white font-bold py-4 rounded-xl text-lg shadow-lg transition active:scale-95 ${
              isProcessing
                ? "bg-red-400 cursor-not-allowed"
                : "bg-red-500 hover:bg-red-600"
            }`}
          >
            {isProcessing ? "Processing..." : "Proceed to Pay"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
