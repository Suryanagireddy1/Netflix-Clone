import React, { useEffect, useRef } from 'react'
import './NavBar.css'
import logo from '../../assets/logo.png'
import search_icon from '../../assets/search_icon.svg'
import bell_icon from '../../assets/bell_icon.svg'
import caret_icon from '../../assets/caret_icon.svg'
import profile_img from '../../assets/profile_img.png'
import { logout } from '../../Firebase'



const NavBar = () => {

  const navRef = React.useRef();
  useEffect(() => {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 80) {
        navRef.current.classList.add('nav-black')
      }
      else {
        navRef.current.classList.remove('nav-black')
      }
    })
  }, [])

  return (
    <div ref={navRef} className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="Logo" className="logo" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>My List</li>
          <li>Browse by Language</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={search_icon} alt="" className="icon" />
        <p>Children</p>
        <img src={bell_icon} alt="" className="icon" />
        <div className="navbar-profile">
          <img src={profile_img} alt="Profile" className="profile" />
          <img src={caret_icon} alt="" />
          <div className="dropdown">
            <p onClick={()=>{logout()}}>Sign out of Netflix</p>
          </div>
        </div>
    </div>
    </div>
  )
}

export default NavBar