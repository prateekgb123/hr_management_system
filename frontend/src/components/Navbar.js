import React, {
  useEffect,
  useState
} from 'react';

import '../styles/Navbar.css';

function Navbar() {

  const [darkMode, setDarkMode] =
    useState(false);

  useEffect(() => {

    const savedTheme =
      localStorage.getItem('theme');

    if (savedTheme === 'dark') {

      document.body.classList.add('dark');

      setDarkMode(true);

    }

  }, []);

  const toggleTheme = () => {

    if (darkMode) {

      document.body.classList.remove('dark');

      localStorage.setItem(
        'theme',
        'light'
      );

    } else {

      document.body.classList.add('dark');

      localStorage.setItem(
        'theme',
        'dark'
      );

    }

    setDarkMode(!darkMode);
  };

  const logout = () => {

    localStorage.removeItem('token');

    localStorage.removeItem('user');

    window.location.href = '/login';
  };

  return (

    <div className="navbar">

      <h2>HR Sync Dashboard</h2>

      <div className="nav-right">

        <button
          className="dark-btn"
          onClick={toggleTheme}
        >
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Navbar;