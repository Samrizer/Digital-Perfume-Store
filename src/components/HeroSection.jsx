import React from 'react';

const HeroSection = () => {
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
                <div className="promo-products">
                    <div className="product-preview"></div>
                    <div className="product-preview"></div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;