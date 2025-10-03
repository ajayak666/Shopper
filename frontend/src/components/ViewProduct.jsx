import React, { useEffect, useState } from 'react';
import {
  Card, CardActions, CardContent, CardMedia,
  Button, Typography, Grid, Box, CircularProgress
} from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Admin from './Admin';

const View = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:3005/view")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const deleteProduct = (id) => {
    axios.delete(`http://localhost:3005/delete/${id}`)
      .then((res) => {
        alert(res.data.message);
        // Instead of reload, filter out the deleted item
        setProducts(products.filter(item => item._id !== id));
      })
      .catch((err) => {
        alert("Failed to delete product.");
        console.error(err);
      });
  };

  const updateProduct = (val) => {
    navigate("/addprdct", { state: { val } });
  };

  return (
    <div>
      <Admin />
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom align="center" fontWeight="bold">
          Product List
        </Typography>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
            <CircularProgress />
          </Box>
        ) : products.length === 0 ? (
          <Typography variant="h6" color="text.secondary" align="center" sx={{ mt: 4 }}>
            No products found.
          </Typography>
        ) : (
          <Grid container spacing={3}>
            {products.map((val) => (
              <Grid item xs={12} sm={6} md={4} key={val._id}>
                <Card sx={{ maxWidth: 345, mx: 'auto', borderRadius: 3, boxShadow: 4 }}>
                  <CardMedia
                    sx={{ height: 200, backgroundSize: 'cover' }}
                    image={val.Image || 'https://via.placeholder.com/300x200?text=No+Image'}
                    title={val.ProductName}
                  />
                  <CardContent>
                    <Typography gutterBottom variant="h6" component="div" fontWeight="bold">
                      {val.ProductName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {val.Description || "No description provided."}
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                    <Button
                      variant="contained"
                      color="error"
                      onClick={() => deleteProduct(val._id)}
                    >
                      Delete
                    </Button>
                    <Button
                      variant="contained"
                      color="success"
                      onClick={() => updateProduct(val)}
                    >
                      Update
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </div>
  );
};

export default View;
