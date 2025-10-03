import React from 'react';
import { Avatar, Button, TextField, Box, Typography, Grid, Paper } from '@mui/material';
import NavBar from './Navbar';

const Profile = () => {
  return (
    <div>
      <NavBar />
      <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#f4f5f5' }}>
        {/* Sidebar */}
        <Box sx={{
          width: 240,
          bgcolor: '#ffffff',
          boxShadow: 3,
          p: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}>
          <Avatar sx={{ width: 80, height: 80, mb: 2 }} />
          <Typography variant="h6" sx={{ mb: 1 }}>John Doe</Typography>
          <Button variant="contained" sx={{ bgcolor: '#f1c232', mb: 2 }}>Edit Profile</Button>
          <Button variant="outlined" sx={{ mb: 1 }}>Orders</Button>
          <Button variant="outlined" sx={{ mb: 1 }}>Wishlist</Button>
          <Button variant="outlined" sx={{ mb: 1 }}>Settings</Button>
        </Box>

        {/* Profile Form */}
        <Box sx={{ flexGrow: 1, p: 3 }}>
          <Paper sx={{ p: 3, bgcolor: '#ffffff', borderRadius: 2, boxShadow: 3 }}>
            <Typography variant="h5" sx={{ mb: 3 }}>Edit Profile</Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="First Name" variant="outlined" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Last Name" variant="outlined" />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Username" variant="outlined" />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Email" variant="outlined" />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Phone Number" variant="outlined" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Date of Birth" variant="outlined" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField fullWidth label="Gender" variant="outlined" />
              </Grid>
            </Grid>
            <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
              <Button variant="contained" sx={{ bgcolor: '#f1c232' }}>Save Changes</Button>
            </Box>
          </Paper>
        </Box>
      </Box>
    </div>
  );
};

export default Profile;
