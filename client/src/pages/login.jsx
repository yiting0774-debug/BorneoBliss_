import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaChartColumn } from 'react-icons/fa6';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [login, setLogin] = useState(false);
  const [remember, setRemember] = useState(false);
  const [term, setTerm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    // Check if username and password are provided
    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    // Check if terms are accepted
    if (!term) {
      setError('You must agree to the Terms of Service.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const res = await axios.post('http://localhost:5174/login', {
        username,
        password,
      });

      console.log(res.data); // Check backend response

      if (res.data.success) {
          setLogin(true);
          if (remember) {
            localStorage.setItem('rememberedUser', JSON.stringify({username}));
          } else {
            localStorage.removeItem('rememberedUser');
          }

          setUsername('');
          setPassword('');
          setRemember(false);
          } else {
            setError(res.data.message || 'Invalid login credential');
          }
    } catch (err) {
      setError('Invalid login credentials.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wform}>
      {!login ? (
        <div>
          <img src="logo.png" alt="Logo" style={styles.logo} />
          <form style={styles.form} onSubmit={handleLogin}>
            <h3 style={{ textAlign: 'center' }}>Welcome Back!</h3>

            {/* Display error message */}
            {error && (
              <div style={{ color: 'red', textAlign: 'center', marginBottom: '10px' }}>
                {error}
              </div>
            )}

            <div style={styles.inputtext}>
              <label htmlFor="txtUsername">Username</label>
              <input
                type="text"
                placeholder="Enter username"
                value={username}
                id="txtUsername"
                maxLength="20"
                style={styles.input}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div style={styles.inputtext}>
              <label htmlFor="txtPassword">Password</label>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                id="txtPassword"
                maxLength="20"
                style={styles.input}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div style={styles.hori}>
              <label>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() => setRemember(!remember)}
                />
                <b> Remember me</b>
              </label>

              <div style={styles.forgot}>
                <a href="#" style={styles.link}>
                  <b>Forgot Password?</b>
                </a>
              </div>
            </div>

            <div>
              <label>
                <input
                  type="checkbox"
                  checked={term}
                  onChange={() => setTerm(!term)}
                />
                {' '}
                By logging in, you agree to the{' '}
                <a href="#" style={styles.link}>
                  <u>Terms of Service</u>
                </a>
              </label>
            </div>

            <button type="submit" style={styles.button} disabled={loading}>
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      ) : (
        <h2 style={{ textAlign: 'center' }}>Welcome, {username}!</h2>
      )}
    </div>
  );
}

const styles = {
  wform: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#fff',
  },

  form: {
    backgroundColor: '#F0F0F0',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    width: '400px',
  },

  logo: {
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    display: 'block',
    margin: '0 auto 10px auto',
    justifyContent: 'center',
  },

  inputtext: {
    display: 'flex',
    alignItems: 'center',
    gap: '30px',
    justifyContent: 'flex-start',
  },

  input: {
    width: '50%',
    margin: '15px auto 0 auto',
    padding: '8px',
    borderRadius: '5px',
    border: '1px solid black',
    backgroundColor: '#fff',
    boxSizing: 'border-box',
  },

  hori: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '20px',
    marginBottom: '10px',
  },

  button: {
    backgroundColor: 'black',
    color: '#fff',
    borderRadius: '5px',
    margin: '40px auto 0 auto',
    width: '30%',
    padding: '10px',
    cursor: 'pointer',
  },

  link: {
    color: 'black',
    textDecoration: 'none',
  },
};
