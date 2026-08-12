import React, { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import InputAdornment from '@mui/material/InputAdornment';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import { Navigate, useNavigate } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import axios from 'axios';
import { getToken, saveSession } from '../../auth';

const Login = () => {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError('');
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8800/auth/login', {
        username,
        password,
      });
      saveSession(response.data);
      navigate('/home');
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'Serveur indisponible.');
    } finally {
      setLoading(false);
    }
  };

  if (getToken()) {
    return <Navigate to="/home" replace />;
  }

  return (
    <Box
      sx={{
        '& > :not(style)': { m: 1, width: '25ch' },
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '80vh', 
      }}
      component="form"
      noValidate
      autoComplete="off"
      onSubmit={handleSubmit}

    >
      <img 
        alt="MEF-Logo"
        width="140px"
        height="170px"
        src={`../../assets/Logo.jpg`}
        style={{cursor:"pointer", borderRadius:"10px"}}
      />
      <TextField
        label="Identifiant"
        variant="standard"
        style={{ width: '500px', marginBottom: '16px' }}
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <TextField
        id="standard-basic"
        label={
          <span style={{ textAlign: 'center' }}>
            Saisissez votre mot de passe
          </span>
        }
        variant="standard"
        style={{ width: '500px', marginBottom: '16px' }}
        type={showPassword ? 'text' : 'password'}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        InputLabelProps={{
          sx: { textAlign: 'center', width: '100%' },
        }}
        InputProps={{
          sx: {
            textAlign: 'center',
            '& input': {
              textAlign: 'center',
              marginLeft: '50%', // Pour déplacer le texte vers le centre
              transform: 'translateX(-50%)', // Ajustement pour centrer correctement
            },
          },
          endAdornment: (
            <InputAdornment position="end">
              <Button
                tabIndex={-1}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </Button>
            </InputAdornment>
          ),
        }}
      />
      {error && <Alert severity="error" sx={{ width: '500px' }}>{error}</Alert>}
      <Button variant="contained" color="success" type="submit" disabled={loading}>
        {loading ? 'Connexion…' : 'Connexion'}
      </Button>
    </Box>
  );
};

export default Login;
