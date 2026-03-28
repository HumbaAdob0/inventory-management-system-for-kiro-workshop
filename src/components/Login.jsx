import { useState } from 'react';
import './Login.css';

const DEMO_USERS = {
  admin: { username: 'admin', password: 'admin123', role: 'admin' },
  user: { username: 'user', password: 'user123', role: 'user' }
};

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = Object.values(DEMO_USERS).find(
      u => u.username === username && u.password === password
    );
    
    if (user) {
      onLogin({ username: user.username, role: user.role });
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="login-container">
      <div className="login-geometric-bg">
        <div className="circle"></div>
        <div className="square"></div>
        <div className="triangle"></div>
      </div>
      
      <div className="login-card card">
        <h1 className="login-title">Grocery Inventory</h1>
        
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          {error && <div className="error-message">{error}</div>}
          
          <button type="submit" className="btn btn-primary login-btn">
            Login
          </button>
        </form>
        
        <div className="demo-credentials">
          <p>Demo Credentials:</p>
          <p>Admin: admin / admin123</p>
          <p>User: user / user123</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
