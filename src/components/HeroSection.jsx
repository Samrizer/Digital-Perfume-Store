import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/HeroAuthButtons.css';

const HeroSection = () => {
    const { user, logout } = useContext(AuthContext);
    return (
        <section className="hero-section">
            {/* Image Grid */}
            <div className="hero-images">
                <div className="hero-image-item top-left"></div>
                <div className="hero-image-item top-right"></div>
                <div className="hero-image-item bottom-left"></div>
                <div className="hero-image-item bottom-right"></div>
                <div className="hero-image-item center-main"></div>
            </div>

            {/* Central Promotional Box */}
            <div className="promo-box">
                <p className="tagline">NEW ARRIVALS</p>
                <h1>PRADA / SEAMLESS</h1>
                <p className="description">
                    Discover our new collection of premium clothing, tailored for the discerning individual.
                </p>
                <a href="#" className="btn">Shop The Collection</a>

                {!user ? (
                    <div className="auth-button-group">
                        <Link to="/login" className="btn btn-outline">Log in</Link>
                        <Link to="/signup" className="btn btn-filled">Sign up</Link>
                    </div>
                ) : (
                    <div className="auth-button-group">
                        <button className="btn btn-filled" onClick={() => logout()}>
                            {user.name} • Logged in
                        </button>
                    </div>
                )}
                <div className="promo-products">
                    <div className="product-preview"></div>
                    <div className="product-preview"></div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;