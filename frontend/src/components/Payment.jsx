import React, { useState } from "react";
import NavBar from "./Navbar";
import {
  Box,
  Button,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  Paper,
  CircularProgress
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const total = location.state?.total || 0;

  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [loading, setLoading] = useState(false);

  const user = (() => {
    try {
      const data = JSON.parse(localStorage.getItem("user"));
      return data;
    } catch {
      return { email: localStorage.getItem("user") }; // fallback
    }
  })();

  const handlePayment = async () => {
    setLoading(true);
    try {
      alert(`${paymentMethod} Payment Successful!`);

      // Fetch cart items
      const cartRes = await axios.get("http://localhost:3004/cart");
      const cartItems = cartRes.data;

      // Place order
      await axios.post("http://localhost:3004/order", {
        userId: user?._id || "guest", // fallback to 'guest' if ID missing
        products: cartItems,
        totalAmount: total,
        paymentMethod
      });

      // Clear cart
      for (const item of cartItems) {
        await axios.delete(`http://localhost:3004/cart/${item._id}`);
      }

      // Redirect to product page
      navigate("/prdct");
    } catch (error) {
      console.error("Payment error:", error);
      alert("Something went wrong while processing your order.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <NavBar />
      <Box
        sx={{
          maxWidth: 500,
          mx: "auto",
          mt: 8,
          p: 4,
          backgroundColor: "#f5f5f5",
          borderRadius: 2,
          boxShadow: 3
        }}
        component={Paper}
      >
        <Typography
          variant="h4"
          sx={{ fontWeight: "bold", color: "var(--color-primary)", mb: 2, textAlign: "center" }}
        >
          Payment Page
        </Typography>

        <Typography variant="h6" sx={{ mb: 2 }}>
          Total Amount: ₹{total}
        </Typography>

        <Typography variant="h6" sx={{ mb: 1 }}>
          Select Payment Method:
        </Typography>

        <RadioGroup
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <FormControlLabel value="UPI" control={<Radio />} label="UPI Payment" />
          <FormControlLabel value="COD" control={<Radio />} label="Cash on Delivery" />
        </RadioGroup>

        <Button
          variant="contained"
          fullWidth
          sx={{
            mt: 4,
            backgroundColor: "#1b0c0f",
            "&:hover": { backgroundColor: "#dd0e0e" }
          }}
          onClick={handlePayment}
          disabled={loading}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : "Pay Now"}
        </Button>
      </Box>
    </div>
  );
};

export default Payment;
