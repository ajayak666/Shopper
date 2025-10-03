import { Button, TextField, Box, Typography } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signup = () => {
  const [user, setUser] = useState({ Username: "", Email: "", Password: "", ConfirmPassword: "" })
  const navigate = useNavigate()

  const inputhandler = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value })
    console.log(user)
  }

  const addHandler = () => {
    axios.post("http://localhost:3005/signup", user)
      .then((res) => {
        if (res.data.success === true) {
          navigate("/")
          console.log(res.data.message)
          alert(res.data.message)
        }
      })
      .catch((err) => {
        console.log("SignUp Error : ", err)
        alert("Connect to Network")
      })
  }

  return (
    <Box
      sx={{
        bgcolor: '#0d47a1', // New dark blue background
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        p: 3,
      }}
    >
      <Box
        sx={{
          bgcolor: '#e3f2fd', // Light blue background for form container
          p: 4,
          borderRadius: 3,
          boxShadow: 3,
          maxWidth: 400,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          textAlign: 'center',
          color: '#0d47a1', // Dark blue font color
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Signup Page
        </Typography>

        <TextField
          label="NAME"
          variant='outlined'
          name='Username'
          value={user.Username}
          onChange={inputhandler}
          fullWidth
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: '#0d47a1' },
              '&:hover fieldset': { borderColor: '#1565c0' },
              '&.Mui-focused fieldset': { borderColor: '#1565c0' },
            },
            '& .MuiInputLabel-root': { color: '#0d47a1' },
            '& .MuiInputLabel-root.Mui-focused': { color: '#1565c0' },
          }}
        />
        <TextField
          label="EMAIL"
          variant='outlined'
          name='Email'
          value={user.Email}
          onChange={inputhandler}
          fullWidth
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: '#0d47a1' },
              '&:hover fieldset': { borderColor: '#1565c0' },
              '&.Mui-focused fieldset': { borderColor: '#1565c0' },
            },
            '& .MuiInputLabel-root': { color: '#0d47a1' },
            '& .MuiInputLabel-root.Mui-focused': { color: '#1565c0' },
          }}
        />
        <TextField
          label="PASSWORD"
          variant='outlined'
          name='Password'
          value={user.Password}
          onChange={inputhandler}
          type="password"
          fullWidth
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: '#0d47a1' },
              '&:hover fieldset': { borderColor: '#1565c0' },
              '&.Mui-focused fieldset': { borderColor: '#1565c0' },
            },
            '& .MuiInputLabel-root': { color: '#0d47a1' },
            '& .MuiInputLabel-root.Mui-focused': { color: '#1565c0' },
          }}
        />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
          <Link to='/home' style={{ textDecoration: 'none', flex: 1 }}>
            <Button
              variant="contained"
              onClick={addHandler}
              fullWidth
              sx={{
                bgcolor: '#0d47a1',
                '&:hover': { bgcolor: '#1565c0' },
                fontWeight: 'bold',
              }}
            >
              ENTER
            </Button>
          </Link>

          <Link to='/lgn' style={{ textDecoration: 'none', flex: 1 }}>
            <Button
              variant='contained'
              fullWidth
              sx={{
                bgcolor: '#0d47a1',
                '&:hover': { bgcolor: '#02346dff' },
                fontWeight: 'bold',
              }}
            >
              LOGIN
            </Button>
          </Link>
        </Box>
      </Box>
    </Box>
  )
}

export default Signup
