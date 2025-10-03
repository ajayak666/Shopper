import { Box, Button, TextField, Typography } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Admin from './Admin'

const Add = () => {
  const [input, setInput] = useState({
    ProductName: '',
    Price: '',
    Description: '',
    Image: ''
  })

  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (location.state !== null) {
      setInput({
        ProductName: location.state.val.ProductName,
        Price: location.state.val.Price,
        Description: location.state.val.Description,
        Image: location.state.val.Image
      })
    }
  }, [])

  const inputHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value })
  }

  const addHandler = () => {
    if (location.state !== null) {
      axios
        .put('http://localhost:3005/update/' + location.state.val._id, input)
        .then((res) => {
          alert(res.data.message)
        })
    } else {
      axios.post('http://localhost:3005/add', input).then((res) => {
        alert(res.data.message)
      })
    }
  }

  return (
    <div>
      <Admin />
      <Box
        sx={{
          maxWidth: 500,
          mx: 'auto',
          p: 4,
          backgroundColor: '#f9f9f9',
          borderRadius: 2,
          boxShadow: 3,
        }}
      >
        <Typography
          variant="h5"
          sx={{ fontWeight: 'bold', color: 'var(--color-primary)', mb: 3 }}
        >
          {location.state ? 'Update Product' : 'Add Product'}
        </Typography>

        <TextField
          fullWidth
          variant="outlined"
          label="Product Name"
          name="ProductName"
          value={input.ProductName}
          onChange={inputHandler}
          margin="normal"
        />

        <TextField
          fullWidth
          variant="outlined"
          label="Description"
          name="Description"
          value={input.Description}
          onChange={inputHandler}
          margin="normal"
          multiline
          rows={3}
        />

        <TextField
          fullWidth
          variant="outlined"
          label="Price"
          name="Price"
          value={input.Price}
          onChange={inputHandler}
          margin="normal"
          type="number"
        />

        <TextField
          fullWidth
          variant="outlined"
          label="Image URL"
          name="Image"
          value={input.Image}
          onChange={inputHandler}
          margin="normal"
        />

        <Button
          fullWidth
          variant="contained"
          sx={{
            mt: 3,
            backgroundColor: '#1b0c0f',
            '&:hover': { backgroundColor: '#dd0e0e' },
          }}
          onClick={addHandler}
        >
          {location.state ? 'Update' : 'Add'}
        </Button>
      </Box>
    </div>
  )
}

export default Add
