import React, { useState, useEffect, useContext } from 'react';
import { Link } from "react-router-dom";
import '../App.css';
import { AuthContext } from '../context/AuthContext';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { user, logout } = useContext(AuthContext);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.pageYOffset > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const headerClasses = `navbar ${isMenuOpen ? 'menu-active' : ''} ${isScrolled ? 'scrolled' : ''}`;

    const handleAuthClick = () => {
        // Close menu after clicking auth button on mobile
        setIsMenuOpen(false);
    };

    return (
        <header className={headerClasses}>
            <div className="logo">LUXURY BRAND</div>

            <nav>
                <ul>
                    <li><Link to="/shop">Shop</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/editorial">Editorial</Link></li>
                    <li><Link to="/stores">Stores</Link></li>
                </ul>
            </nav>

            <div className="user-actions">
                <input type="text" placeholder="Search..." className="search-input" />
                <span className="cart-text">Cart (0)</span>

                {!user ? (
                    <>
                        <Link to="/login" className="auth-btn" onClick={handleAuthClick} title="Login">Log in</Link>
                        <Link to="/signup" className="auth-btn signup" onClick={handleAuthClick} title="Sign up">Sign up</Link>
                    </>
                ) : (
                    <button
                        className="user-btn"
                        onClick={() => {
                            logout();
                            setIsMenuOpen(false);
                        }}
                        title="Click to sign out"
                    >
                        <span className="user-name">{user.name.split(' ')[0]}</span> ✓
                    </button>
                )}

                <span className="menu-toggle" onClick={toggleMenu}>
                    {isMenuOpen ? '✕' : '≡'}
                </span>
            </div>
        </header>
    );
};

export default Header;
