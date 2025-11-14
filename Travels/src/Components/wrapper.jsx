import React from 'react'
import { Link } from 'react-router-dom'
import './Wrapper.css'

const Wrapper = ({token, handleLogout, children}) => {

    const logout = () => {
        handleLogout()
        console.log("0000000000000")
    }

  return (
    <div className="wrapper">
        <nav className="navbar">
            <div className="nav-container">
                    <span className="logo-icon">✈️</span>
                    <span className="logo-text">TravelExplore</span>
                
                <ul className="nav-menu">
                    <li><Link to="/" className="nav-link">Home</Link></li>
                    <li><Link to="/buslist" className="nav-link">Bus List</Link></li>
                    <li><Link to="/my-bookings" className="nav-link">Bookings</Link></li>
                </ul>

                <div className="nav-auth">
                    {token ? (
                        <button onClick={logout} className="btn btn-logout">
                            Logout
                        </button>
                    ) : (
                        <Link to="/login">
                            <button className="btn btn-login">Login</button>
                        </Link>
                    )}
                </div>
            </div>
        </nav>
        <main className="main-content">{children}</main>
    </div>
  )
}

export default Wrapper