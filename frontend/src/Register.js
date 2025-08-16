import React, { useState } from 'react';
import Layout from './components/Layout';
import {
  Paper, TextField, Typography, Button, Link, Fade, CircularProgress,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [wiggle, setWiggle] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (res.ok) {
        setLoading(false);
        setSuccess('Registration successful! Redirecting to login...');
        setEmail('');
        setPassword('');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setLoading(false);
        setError(data.error || 'Registration failed');
        setWiggle(true);
        setTimeout(() => setWiggle(false), 500);
      }
    } catch {
      setLoading(false);
      setError('Network error');
      setWiggle(true);
      setTimeout(() => setWiggle(false), 500);
    }
  };

  return (
    <Layout>
      <Fade in={true} timeout={800}>
        <Paper
          elevation={10}
          sx={{
            p: 4,
            width: { xs: "100%", sm: 340 },
            borderRadius: 4,
            textAlign: 'center',
            position: 'relative',
            transition: "box-shadow 0.4s, transform 0.15s",
            boxShadow: theme => `0px 8px 32px 0px ${theme.palette.mode === 'dark' ? '#0008' : '#72edf280'}`,
            '&:hover': {
              boxShadow: '0px 16px 64px 0px #5151e599',
              transform: "scale(1.018)"
            },
            animation: wiggle ? 'wiggle .3s' : 'none',
            '@keyframes wiggle': {
              '0%': { transform: 'translateX(0)' },
              '15%': { transform: 'translateX(-8px)' },
              '35%': { transform: 'translateX(8px)' },
              '55%': { transform: 'translateX(-5px)' },
              '72%': { transform: 'translateX(5px)' },
              '100%': { transform: 'translateX(0)' },
            }
          }}
        >
          <Typography variant="h4" fontWeight="bold" mb={2}>Sign Up</Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              type="email"
              label="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              margin="normal"
              fullWidth
              autoComplete="email"
              disabled={loading}
              sx={{
                '& .MuiInputBase-root': { transition: 'box-shadow 0.2s' },
                '& .Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#72edf2',
                  boxShadow: '0 0 8px #72edf288'
                }
              }}
            />
            <TextField
              type="password"
              label="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              margin="normal"
              fullWidth
              autoComplete="new-password"
              disabled={loading}
              sx={{
                '& .MuiInputBase-root': { transition: 'box-shadow 0.2s' },
                '& .Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#72edf2',
                  boxShadow: '0 0 8px #72edf288'
                }
              }}
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{
                mt: 2, borderRadius: 3, py: 1.3,
                transition: "all 0.2s",
                '&:hover': {
                  transform: "scale(1.05)",
                  backgroundColor: "primary.dark"
                }
              }}
              disabled={loading}
            >
              {loading
                ? <CircularProgress size={22} color="inherit" />
                : 'Register'
              }
            </Button>
          </form>
          {error && <Typography color="error" mt={2}>{error}</Typography>}
          {success && <Typography color="success.main" mt={2}>{success}</Typography>}
          <Typography mt={2}>
            Already have an account?{" "}
            <Link href="/login" underline="hover">Login here</Link>
          </Typography>
        </Paper>
      </Fade>
    </Layout>
  );
};

export default Register;
