import React from 'react'
import { AppBar, Button, Toolbar, InputBase, Box } from '@mui/material'
import { Link } from 'react-router-dom'
import MapsHomeWorkTwoToneIcon from '@mui/icons-material/MapsHomeWorkTwoTone'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import PersonPinIcon from '@mui/icons-material/PersonPin'
import InputIcon from '@mui/icons-material/Input'
import SearchIcon from '@mui/icons-material/Search'

const NavBar = () => {
  return (
    <AppBar position="static" sx={{ backgroundColor: '#131921', paddingX: 2 }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        
        {/* Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', color: 'white', fontWeight: 'bold', fontSize: '1.5rem', cursor: 'pointer', textDecoration: 'none' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
            <MapsHomeWorkTwoToneIcon sx={{ mr: 1, fontSize: 30 }} />
            SHOPPER
          </Link>
        </Box>

        {/* Search Bar */}
        <Box
          sx={{
            flex: 1,
            mx: 3,
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'white',
            borderRadius: 1,
            paddingLeft: 1,
          }}
        >
          <InputBase
            placeholder="Search products..."
            sx={{ flex: 1, px: 1, fontSize: '1rem' }}
            inputProps={{ 'aria-label': 'search' }}
          />
          <Button
            variant="contained"
            sx={{ bgcolor: '#febd69', color: 'black', padding: '6px 12px', '&:hover': { bgcolor: '#f3a847' } }}
          >
            <SearchIcon />
          </Button>
        </Box>

        {/* Navigation Links */}
        <Box sx={{ display: 'flex', gap: 2, color: 'white', alignItems: 'center' }}>
          <Link to="/lgn" style={{ textDecoration: 'none', color: 'white' }}>
            <Button startIcon={<InputIcon />} sx={{ color: 'white', textTransform: 'none' }}>
              Login
            </Button>
          </Link>
          <Link to="/home" style={{ textDecoration: 'none', color: 'white' }}>
            <Button startIcon={<MapsHomeWorkTwoToneIcon />} sx={{ color: 'white', textTransform: 'none' }}>
              Home
            </Button>
          </Link>
          <Link to="/cart" style={{ textDecoration: 'none', color: 'white' }}>
            <Button startIcon={<ShoppingCartIcon />} sx={{ color: 'white', textTransform: 'none' }}>
              Cart
            </Button>
          </Link>
          <Link to="/prof" style={{ textDecoration: 'none', color: 'white' }}>
            <Button startIcon={<PersonPinIcon />} sx={{ color: 'white', textTransform: 'none' }}>
              Profile
            </Button>
          </Link>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default NavBar
