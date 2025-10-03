
import React from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import axios from 'axios';
import { Backdrop, Box, Fade, Grid, Modal } from '@mui/material';
import { useState } from 'react';
import NavBar from './Navbar';
import { Link } from 'react-router-dom';



const Productlist = () => {
  var[product,setProduct]=useState([]);
      
          axios.get("http://localhost:3005/view")
          .then((res)=>{
              console.log(res.data)
              setProduct(res.data)
          })

           const addToCart = (product) => {
    axios.post("http://localhost:3005/addcart", product)
      .then(() => alert("Added to Cart!"))
      .catch((err) => console.error(err));
  };

  const addToWishlist = (product) => {
  const user = JSON.parse(localStorage.getItem("user"));
  axios.post("http://localhost:3005/addwishlist", {
    ...product,
    userId: user.id,
  })
    .then(() => alert("Added to Wishlist!"))
    .catch((err) => console.error(err));
};
const [openModal, setOpenModal] = useState(false);
const [selectedProduct, setSelectedProduct] = useState(null);

const handleOpen = (product) => {
  setSelectedProduct(product);
  setOpenModal(true);
};

const handleClose = () => {
  setOpenModal(false);
};

  return (
    <div>
      <NavBar/>
      <br/><br/>
       <Grid container spacing={3} justifyContent="center" sx={{ padding: "2rem" }}>
       
       {product.map((val)=>{
              return(
                
              <Card sx={{ maxWidth: 300, borderRadius: "12px", boxShadow: 3 }}>
            <CardMedia
              sx={{ height: 350 }}
              image={val.Image}
              title="product image"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div" sx={{ fontWeight: "bold", color: "var(--color-primary)" }}>
                {val.ProductName}
              </Typography>
              <Typography variant="body2" sx={{ color: "var(--color-text-light)", mb: 1.5 }}>
                {val.Description}
              </Typography>
               <Typography gutterBottom variant="h5" component="div" sx={{ fontWeight: "bold", color: "var(--color-primary)" }}>
                ₹{val.Price}
              </Typography>
            </CardContent>
            <CardActions>
              <Box onClick={() => handleOpen(val)} sx={{ cursor: 'pointer' }}>
  <Card sx={{ maxWidth: 300, borderRadius: "12px", boxShadow: 5, transition: '0.3s', '&:hover': { boxShadow: 10 } }}>
    {/* CardMedia, CardContent, CardActions */}
  </Card>
</Box>
<Modal
  open={openModal}
  onClose={handleClose}
  closeAfterTransition
  BackdropComponent={Backdrop}
  BackdropProps={{ timeout: 500 }}
>
  <Fade in={openModal}>
    <Box sx={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      width: 400,
      bgcolor: 'background.paper',
      border: '2px solid #000',
      boxShadow: 24,
      p: 4,
      borderRadius: 2,
    }}>
      {selectedProduct && (
        <>
          <img
            src={selectedProduct.Image}
            alt={selectedProduct.ProductName}
            style={{ width: '100%', height: 'auto', borderRadius: 8 }}
          />
          <Typography variant="h6" mt={2}>
            {selectedProduct.ProductName}
          </Typography>
          <Typography variant="body1" mt={1}>
            {selectedProduct.Description}
          </Typography>
          <Typography variant="h6" color="primary" mt={10}>
            ₹{selectedProduct.Price}
          </Typography>
        </>
      )}
    </Box>
  </Fade>
</Modal>


             
             <Button size="small" variant="contained" color="primary" onClick={() => addToCart(val)}>
  Add to Cart
</Button>

<Button variant="contained" color="success" component={Link} to="/payment">
  Buy Now
</Button>

            </CardActions>
          </Card>)
          
               })}
            </Grid>
            
      </div>
  )
}

export default Productlist