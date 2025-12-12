import React from 'react';

const Editorial = () => {
    return (
        <section className="editorial-section" data-animate="zoom">
            <div className="editorial-content" data-animate="slide-left">
                <h2 data-animate="zoom" data-once="true">Our Story.</h2>
                <p data-animate> 
                    A brief description about the brand, its values, and its craftsmanship. 
                    This text should be relatively short and centered.
                </p>
                <a href="#" className="btn-text" data-animate="slide-right">Read More</a>
            </div>
            
            <div className="editorial-media" data-animate="slide-right">
                <div className="editorial-image" data-animate="zoom"></div>
                <div className="editorial-text-overlay" data-animate="slide-left" data-once="true">
                    <p>Crafted for the modern life.</p>
                </div>
            </div>
        </section>
    );
};

export default Editorial;