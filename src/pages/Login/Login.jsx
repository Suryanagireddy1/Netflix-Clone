import React, { useState } from 'react';
import './Login.css';
import Logo from '../../assets/Logo.png';
import { login, signup } from '../../Firebase';
import netflix_spinner from '../../assets/netflix_spinner.gif';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [signState, setSignState] = useState("Sign In");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const user_auth = async (event) => {
    event.preventDefault();
    setLoading(true);

    if (!email || !password || (signState === "Sign Up" && !name)) {
      alert("Please fill all fields");
      setLoading(false);
      return;
    }

    try {
      if (signState === "Sign In") {
        await login(email, password);
      } else {
        await signup(name, email, password);
      }
      navigate('/'); // Redirect to home after login/signup
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return loading ? (
    <div className='login-spinner'>
      <img src={netflix_spinner} alt="Loading..." />
    </div>
  ) : (
    <div className='login'>
      <img src={Logo} alt="Logo" className='login-logo'/>
      <div className="login-form">
        <h2>{signState}</h2>
        <form onSubmit={user_auth}>
          {signState === "Sign Up" && (
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder='Enter Your Name'/>
          )}
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email or phone number'/>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder='Password'/>
          <button type='submit'>{signState}</button>
          <div className="form-help">
            <div className="remember">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember me</label>
            </div>
            <p>Need help?</p>
          </div>
        </form>
        <div className="form-switch">
          {signState === "Sign In" ? (
            <p>New to Netflix? <span onClick={() => setSignState("Sign Up")}>Sign Up Now</span></p>
          ) : (
            <p>Already have an account? <span onClick={() => setSignState("Sign In")}>Sign in Now</span></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
