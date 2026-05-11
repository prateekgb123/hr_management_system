import React, { useState } from 'react';

import axios from 'axios';

import {
  Link,
  useNavigate
} from 'react-router-dom';

import '../styles/Auth.css';

function Login() {

  const [email, setEmail] =
    useState('');

  const [password, setPassword] =
    useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(

        'http://127.0.0.1:5000/api/auth/login',

        {
          email,
          password
        }

      );

      // SAVE TOKEN
      localStorage.setItem(
        'token',
        response.data.token
      );

      // SAVE USER
      localStorage.setItem(
        'user',
        JSON.stringify(response.data.user)
      );

      // REDIRECT
      navigate('/');

    } catch (error) {

      alert(
        error.response.data.message
      );

    }
  };

  return (

    <div className="auth-container">

      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >

        <h1>Login</h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button type="submit">
          Login
        </button>

        <p>

          Don't have an account?

          <Link to="/signup">
            Signup
          </Link>

        </p>

      </form>

    </div>
  );
}

export default Login;