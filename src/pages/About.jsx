import React, { useRef, useState, useEffect } from 'react';
import './Home.css'; 

// --- Custom Hook for Scroll Animation ---
// This hook determines if an element is currently in the viewport.
const useInView = (ref, threshold = 0.1) => {
    const [isInView, setIsInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                // If the element is intersecting the viewport at or above the threshold, set to true
                if (entry.isIntersecting) {
                    setIsInView(true);
                    // Stop observing once it's visible, so the animation only plays once
                    observer.unobserve(entry.target);
                }
            },
            { threshold }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                observer.unobserve(ref.current);
            }
        };
    }, [ref, threshold]);

    return isInView;
};


// Component for a key feature block (image + text)
const FeatureBlock = ({ title, description, image, reversed }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, 0.3); // Triggers when 30% of element is visible

    return (
        <div 
            ref={ref}
            // Add 'animate-in' class when in view to trigger the CSS animation
            className={`about-feature-block ${reversed ? 'reversed' : ''} ${isInView ? 'animate-in' : ''}`}
        >
            {/* Image container: Fade in and slide up slightly */}
            <div className="about-image-container fade-slide-up">
                <img 
                    src={image} 
                    alt={title} 
                    className="about-image" 
                    onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/800x600/ccc/555?text=Brand+Image" }}
                />
            </div>
            {/* Text content: Fade in from the side */}
            <div className={`about-text-content fade-in-from-${reversed ? 'right' : 'left'}`}>
                <h2>{title}</h2>
                <p>{description}</p>
                <button className="btn-about">Read Our Story</button>
            </div>
        </div>
    );
};


export default function About() {
    const heroRef = useRef(null);
    const teamRef = useRef(null);

    const isHeroInView = useInView(heroRef, 0.1); // Hero animates quickly
    const isTeamInView = useInView(teamRef, 0.2); // Team section animates when 20% visible

    return (
        <div className="content-main-area"> 
            <section id='about'>
                
                {/* 1. Hero Section: Animates the moment the page loads or scrolls into view */}
                <div 
                    ref={heroRef}
                    className={`about-hero ${isHeroInView ? 'animate-in' : ''}`}
                >
                    <h1 className="fade-slide-up" style={{ transitionDelay: '0s' }}>
                        Our Commitment to Timeless Luxury
                    </h1>
                    <p className="fade-slide-up" style={{ transitionDelay: '0.2s' }}>
                        Founded on the principle of impeccable quality and understated elegance, we craft products designed to last a lifetime.
                    </p>
                </div>

                {/* 2. Mission and Quality Block */}
                <FeatureBlock
                    title="Impeccable Craftsmanship"
                    description="Every piece in our collection is the result of meticulous artistry, combining age-old traditions with modern innovation. From sourcing the finest raw materials to the final finishing touch, quality is our non-negotiable standard."
                    image="/images/img15.png"
                    reversed={false}
                />

                {/* 3. Sustainability and Vision Block */}
                <FeatureBlock
                    title="A Vision for Tomorrow"
                    description="Beyond beauty, our brand is dedicated to sustainability. We employ ethical practices, minimize our environmental footprint, and ensure transparency in our supply chain, proving that luxury can be responsible."
                    image="/images/img16.png"
                    reversed={true}
                />

                {/* 4. Team Section: Simple fade in and slide up */}
                <div 
                    ref={teamRef}
                    className={`about-team-section ${isTeamInView ? 'animate-in' : ''}`}
                >
                    <h2 className="fade-slide-up" style={{ transitionDelay: '0s' }}>
                        The People Behind the Brand
                    </h2>
                    <p className='team-intro fade-slide-up' style={{ transitionDelay: '0.1s' }}>
                        We are a small, passionate team of designers, artisans, and innovators dedicated to upholding our legacy of excellence.
                    </p>
                    
                    <div className="team-photos">
                        {/* Use transition-delay on individual team members for staggered effect */}
                        <div className="team-member fade-slide-up" style={{ transitionDelay: '0.2s' }}>
                            <img src="/images/img17.png" alt="CEO" />
                            <p className="team-name">Aditta Baishnab Miso</p>
                            <p className="team-role">CEO & Founder</p>
                        </div>
                        <div className="team-member fade-slide-up" style={{ transitionDelay: '0.3s' }}>
                            <img src="/images/img17.png" alt="Head of Design" />
                            <p className="team-name">Aditta Baishnab Miso</p>
                            <p className="team-role">Head of Design</p>
                        </div>
                        <div className="team-member fade-slide-up" style={{ transitionDelay: '0.4s' }}>
                            <img src="/images/img17.png" alt="Master Artisan" />
                            <p className="team-name">Aditta Baishnab Miso</p>
                            <p className="team-role">Master Artisan</p>
                        </div>
                    </div>
                </div>

            </section>
        </div>
    )
}