import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import '../App.css';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.pageYOffset > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const headerClasses = `navbar ${isMenuOpen ? 'menu-active' : ''} ${isScrolled ? 'scrolled' : ''}`;

    return (
        <header className={headerClasses}>
            <div className="logo">LUXURY BRAND</div>

            <nav>
                <ul>
                    <li><Link to="/shop">Shop</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/editorial">Editorial</Link></li>
                    <li><a href="#">Stores</a></li>
                </ul>
            </nav>

            <div className="user-actions">
                <input type="text" placeholder="Search..." className="search-input" />
                <span>Cart (0)</span>
                <span className="menu-toggle" onClick={toggleMenu}>
                    {isMenuOpen ? '╳' : 'Menu'}
                </span>
            </div>
        </header>
    );
};

export default Header;
