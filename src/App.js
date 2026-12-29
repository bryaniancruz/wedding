import React, { useState } from 'react';
import {
  AppBar,
  Box,
  CssBaseline,
  IconButton,
  Toolbar,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import Dashboard from './pages/Dashboard';
import Analytics from './pages/Analytics';
import Users from './pages/Users';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Help from './pages/Help';
import Logout from './pages/Logout';
import Login from './pages/Login';
import './App.css';
import BNC from './pages/BNC';
import WeddingInvitation from './pages/WeddingInvitation';
import Chatbot from './components/Chatbot';

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('weddingLoggedIn') === 'true');
  const publicPath = window.location.pathname.replace('/', '');
  const isPublicInvitation = publicPath === '/' || publicPath === '/wedding';
  const showWeddingShell = isLoggedIn && !isPublicInvitation;

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogin = () => {
    localStorage.setItem('weddingLoggedIn', 'true');
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('weddingLoggedIn');
    setIsLoggedIn(false);
  };

  const RequireAuth = ({ children }) => {
    return isLoggedIn ? children : <Navigate to="/login" replace />;
  };

  return (
    <Router basename="/wedding">
      <Box sx={{ display: 'flex' }}>
        <CssBaseline />
        {showWeddingShell && (
          <AppBar
            position="fixed"
            sx={{
              width: '100%',
              backgroundColor: 'green',
            }}
          >
            <Toolbar>
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 2, display: { sm: 'none' } }}
              >
                <MenuIcon />
              </IconButton>
            </Toolbar>
          </AppBar>
        )}

        {showWeddingShell && <Sidebar mobileOpen={mobileOpen} onClose={handleDrawerToggle} />}

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: showWeddingShell ? 3 : 0,
            width: '100%',
            transition: 'width 0.3s ease',
          }}
        >
          {showWeddingShell && <Toolbar />}
          <Box sx={{ width: '100%', maxWidth: '100%', mx: 0, px: showWeddingShell ? { xs: 1, sm: 2 } : 0 }}>
            <Routes>
              <Route
                path="/"
                element={<WeddingInvitation />}
              />
              <Route path="/wedding" element={<WeddingInvitation />} />
              <Route
                path="/login"
                element={isLoggedIn ? <Navigate to="/dashboard" replace /> : <Login onLogin={handleLogin} />}
              />
              <Route path="/dashboard" element={<RequireAuth><Dashboard /></RequireAuth>} />
              <Route path="/analytics" element={<RequireAuth><Analytics /></RequireAuth>} />
              <Route path="/users" element={<RequireAuth><Users /></RequireAuth>} />
              <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />
              <Route path="/settings" element={<RequireAuth><Settings /></RequireAuth>} />
              <Route path="/help" element={<RequireAuth><Help /></RequireAuth>} />
               <Route path="/roulette" element={<RequireAuth><BNC /></RequireAuth>} />
               <Route path="/bnc" element={<Navigate to="/roulette" replace />} />
              <Route path="/logout" element={<RequireAuth><Logout onLogout={handleLogout} /></RequireAuth>} />
            </Routes>
          </Box>
        </Box>
        <Chatbot />
      </Box>
    </Router>
  );
}

export default App;
