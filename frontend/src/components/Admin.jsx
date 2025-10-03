import { AppBar, Toolbar, Button, Typography, Box } from '@mui/material';
import React from 'react';
import { Link } from 'react-router-dom';

const Admin = () => {
  return (
    <div>
      <AppBar
        position="static"
        sx={{
          backgroundColor: '#1976d2', // Blue color (Material UI primary blue)
          boxShadow: 'none',
          borderBottom: '1px solid #e0e0e0',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          {/* Logo / Title */}
          <Typography
            variant="h5"
            sx={{
              color: '#fff',
              fontWeight: 'bold',
              fontFamily: 'Arial',
              letterSpacing: 1.5,
            }}
          >
            Admin Panel
          </Typography>

          {/* Nav Links */}
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Button
              component={Link}
              to="/addprdct"
              sx={{
                color: '#fff',
                textTransform: 'none',
                fontWeight: 500,
                '&:hover': {
                  color: '#ffcccb',
                  backgroundColor: 'transparent',
                },
              }}
            >
              Add Product
            </Button>

            <Button
              component={Link}
              to="/viewprdct"
              sx={{
                color: '#fff',
                textTransform: 'none',
                fontWeight: 500,
                '&:hover': {
                  color: '#ffcccb',
                  backgroundColor: 'transparent',
                },
              }}
            >
              View Products
            </Button>

            <Button
              component={Link}
              to="/lgn"
              sx={{
                color: '#fff',
                textTransform: 'none',
                fontWeight: 500,
                '&:hover': {
                  color: '#ffcccb',
                  backgroundColor: 'transparent',
                },
              }}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
    </div>
  );
};

export default Admin;
