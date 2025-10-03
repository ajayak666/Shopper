import React, { useEffect, useState } from 'react';
import NavBar from './Navbar';
import axios from 'axios';
import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Divider,
  Grid,
  Typography
} from '@mui/material';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [shipping] = useState(50);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();

  // Fetch cart items on load
  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = () => {
    axios.get('http://localhost:3005/cart')
      .then((res) => setCart(res.data))
      .catch((err) => console.error(err));
  };

  const removeFromCart = (id) => {
    axios.delete(`http://localhost:3005/cart/${id}`)
      .then(() => {
        alert("Removed from Cart!");
        fetchCart();
      })
      .catch((err) => console.error(err));
  };

  // Calculate subtotal and total on cart update
  useEffect(() => {
    const sub = cart.reduce((acc, val) => acc + Number(val.Price), 0);
    setSubtotal(sub);
    setTotal(sub + shipping);
  }, [cart]);

  const goToPayment = () => {
    navigate("/payment", { state: { total } });
  };

  return (
    <Box sx={{ backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      <NavBar />

      <Box sx={{ textAlign: "center", pt: 10, mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: "bold", color: "var(--color-primary)" }}>
          My Cart
        </Typography>
      </Box>

      {cart.length === 0 ? (
        <Typography variant="h6" align="center" sx={{ mt: 5 }}>
          Your cart is empty.
        </Typography>
      ) : (
        <>
          <Grid container spacing={3} justifyContent="center" sx={{ px: 2 }}>
            {cart.map((val) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={val._id}>
                <Card sx={{ maxWidth: 345, margin: "auto" }}>
                  <CardMedia
                    sx={{ height: 220 }}
                    image={val.Image}
                    title={val.ProductName}
                  />
                  <CardContent>
                    <Typography gutterBottom variant="h5">
                      {val.ProductName}
                    </Typography>
                    <Typography variant="body2" sx={{ mb: 1 }}>
                      {val.Description}
                    </Typography>
                    <Typography
                      variant="h6"
                      sx={{ color: "var(--color-primary)" }}
                    >
                      ₹{val.Price}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button
                      variant="outlined"
                      color="error"
                      fullWidth
                      onClick={() => removeFromCart(val._id)}
                    >
                      <DeleteOutlineOutlinedIcon />
                      &nbsp;Delete
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Box
            sx={{
              mt: 6,
              p: 3,
              border: "1px solid #ddd",
              borderRadius: 2,
              maxWidth: 400,
              mx: "auto",
              boxShadow: 3,
              backgroundColor: "white",
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
              Price Details
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography>Subtotal:</Typography>
              <Typography>₹{subtotal}</Typography>
            </Box>
            <Box display="flex" justifyContent="space-between" mb={1}>
              <Typography>Shipping Charge:</Typography>
              <Typography>₹{shipping}</Typography>
            </Box>
            <Divider sx={{ my: 2 }} />
            <Box display="flex" justifyContent="space-between" mb={2}>
              <Typography variant="h6">Total:</Typography>
              <Typography variant="h6" color="primary">
                ₹{total}
              </Typography>
            </Box>
            <Button variant="contained" fullWidth onClick={goToPayment}>
              Proceed to Pay
            </Button>
          </Box>
        </>
      )}
    </Box>
  );
};

export default Cart;