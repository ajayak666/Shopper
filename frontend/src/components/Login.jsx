import React, { useState } from 'react';
import {
  Button,
  TextField,
  Typography,
  Box,
  Paper,
  Link as MuiLink
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [input, setInput] = useState({ Email: "", Password: "" });
  const navigate = useNavigate();

  const inputHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const loginHandler = () => {
    axios.post("http://localhost:3005/login", input)
      .then((res) => {
        alert(res.data.message);
        if (res.data.message === "Logged in successfully") {
          localStorage.setItem('user', JSON.stringify({
            email: res.data.email,
            name: res.data.name,
            userType: res.data.userType,
            id: res.data.userId
          }));

          if (res.data.userType === "admin") {
            navigate("/admin");
          } else {
            navigate("/home");
          }
        }
      })
      .catch((err) => {
        console.log("Connect to Network:", err);
        alert("Connect to Network");
      });
  };

  return (
    <Box
      sx={{
        backgroundColor: '#e3f2fd', // Light blue background
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Roboto, sans-serif'
      }}
    >
      <Paper
        elevation={4}
        sx={{
          padding: 5,
          borderRadius: 3,
          width: 400,
          backgroundColor: '#bbdefb', // Slightly darker blue paper
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          boxShadow: '0 10px 20px rgba(33, 150, 243, 0.2)', // Blue shadow
        }}
      >
        <Typography variant="h4" align="center" sx={{ color: '#1565c0', fontWeight: 'bold' }}>
          Welcome Back
        </Typography>

        <TextField
          label="Email"
          name="Email"
          value={input.Email}
          onChange={inputHandler}
          fullWidth
          variant="outlined"
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: '#1565c0' },
              '&:hover fieldset': { borderColor: '#0d47a1' },
              '&.Mui-focused fieldset': { borderColor: '#0d47a1' },
            },
            '& .MuiInputLabel-root': { color: '#1565c0' },
            '& .MuiInputLabel-root.Mui-focused': { color: '#0d47a1' },
          }}
        />

        <TextField
          label="Password"
          name="Password"
          type="password"
          value={input.Password}
          onChange={inputHandler}
          fullWidth
          variant="outlined"
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: '#1565c0' },
              '&:hover fieldset': { borderColor: '#0d47a1' },
              '&.Mui-focused fieldset': { borderColor: '#0d47a1' },
            },
            '& .MuiInputLabel-root': { color: '#1565c0' },
            '& .MuiInputLabel-root.Mui-focused': { color: '#0d47a1' },
          }}
        />

        <Button
          onClick={loginHandler}
          variant="contained"
          fullWidth
          sx={{
            backgroundColor: '#1565c0',
            color: '#fff',
            textTransform: 'none',
            fontWeight: 'bold',
            '&:hover': {
              backgroundColor: '#0d47a1',
            },
          }}
        >
          Login
        </Button>

        <Typography align="center" variant="body2" sx={{ color: '#0d47a1' }}>
          Don't have an account?{' '}
          <MuiLink component={Link} to="/" sx={{ color: '#1565c0', fontWeight: 'bold' }}>
            Sign Up
          </MuiLink>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;
