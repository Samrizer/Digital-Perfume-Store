import React from 'react';

const Editorial = () => {
    return (
        <section className="editorial-section">
            <div className="editorial-content">
                <h2>Our Story.</h2>
                <p>
                    A brief description about the brand, its values, and its craftsmanship. 
                    This text should be relatively short and centered.
                </p>
                <a href="#" className="btn-text">Read More</a>
            </div>
            
            <div className="editorial-media">
                <div className="editorial-image"></div>
                <div className="editorial-text-overlay">
                    <p>Crafted for the modern life.</p>
                </div>
            </div>
        </section>
    );
};

export default Editorial;