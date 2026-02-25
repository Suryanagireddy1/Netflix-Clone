import React, {useState} from 'react'
import './Login.css'
import Logo from '../../assets/logo.png'
import {login, signup} from '../../Firebase'
import netflix_spinner from '../../assets/netflix_spinner.gif'

const Login = () => {

  const [signState, setSignState]=useState("Sign In");
  const [name, setName]=useState("");
  const [email, setEmail]=useState("");
  const [password, setPassword]=useState("");
  const [loading, setLoading]=useState(false);


  const user_auth = async (event) => {
  event.preventDefault();
  setLoading(true);
  if (signState === "Sign In") {
    await login(email, password);
  } else {
    await signup(name, email, password);
  }
  setLoading(false);
  };





  return (
    loading ?
    <div className='login-spinner'>
      <img src={netflix_spinner} alt="" />
    </div>:
    <div className='login'>
      <img src={Logo} alt="" className='login-logo'/>
      <div className="login-form">
        <h2>{signState}</h2>
        <form>
          {signState==="Sign Up"?
          <input type="text" value={name} onChange={(e)=>{setName(e.target.value)}} placeholder='Enter Your name'/>:<></>
        }
          
          <input type="email" value={email} onChange={(e)=>{setEmail(e.target.value)}} placeholder='Email or phone number'/>
          <input type="password" value={password} onChange={(e)=>{setPassword(e.target.value)}} placeholder='Password'/>
          <button onClick={user_auth} type='submit'>{signState}</button>
          <div className="form-help">
            <div className="remember">
              <input type="checkbox" name="" id="" />
              <label htmlFor="">Remember me</label>
            </div>
            <p>Need help?</p>
          </div>
        </form>
        <div className="form-switch">
          {signState==="Sign In"?
          <p>New to Netflix? <span onClick={()=>{setSignState("Sign Up")}}>Sign Up Now</span></p>:
          <p>Already have an account? <span onClick={()=>{setSignState("Sign In")}}>Sign in Now</span></p>
        }
                  
          
        </div>
      </div>
    </div>
  )
}

export default Login