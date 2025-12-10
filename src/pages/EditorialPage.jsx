import React, { useRef, useState, useEffect } from 'react';
import './Home.css'; 

// --- Custom Hook for Scroll Animation (Intersection Observer) ---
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

        // Cleanup function
        return () => {
            if (ref.current) {
                // Use a temporary ref variable for cleanup to avoid issues if ref.current changes during unmount
                const currentRef = ref.current; 
                observer.unobserve(currentRef);
            }
        };
    }, [ref, threshold]);

    return isInView;
};

// --- Reusable Component for Story Grids (Article Blocks) ---
const StoryGridBlock = ({ id, title, lead, body, image, link, reversed, delay }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, 0.2); // Trigger when 20% visible

    // Determine animation directions based on layout reversal
    const contentDirection = reversed ? 'slide-right' : 'slide-left';
    const mediaDirection = reversed ? 'slide-left' : 'slide-right';
    const mediaClassName = reversed ? 'media-right' : 'media-left';

    return (
        <section 
            id={id}
            ref={ref}
            // 'is-visible' class is the key to triggering CSS animations
            className={`editorial-story-grid ${reversed ? 'reverse' : ''} ${isInView ? 'is-visible' : ''}`}
        >
            <div 
                className={`story-media ${mediaClassName} ${mediaDirection} animate-on-scroll`}
                style={{ backgroundImage: `url(${image})`, transitionDelay: `${delay}s` }}
            >
                {/* <span className="media-caption">Image: {title}</span> */}
            </div>
            
            <div 
                className={`story-content ${contentDirection} animate-on-scroll`}
                style={{ transitionDelay: `${delay + 0.2}s` }}
            >
                <h2>{title}</h2>
                <p className="story-lead">{lead}</p>
                <p className="story-body">{body}</p>
                <a href={link} className="btn-read-more">Continue Reading →</a>
            </div>
        </section>
    );
};

// --- Feature Banner Component ---
const FeatureBanner = ({ id, title, subtext, buttonText }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, 0.1);

    return (
        <section 
            id={id}
            ref={ref}
            className={`feature-banner ${isInView ? 'is-visible' : ''}`}
        >
            <div className="banner-overlay">
                <div className={`slide-up animate-on-scroll`} style={{transitionDelay: '0.1s'}}>
                    <h3>{title}</h3>
                    <p>{subtext}</p>
                    <button className="btn-feature">{buttonText}</button>
                </div>
            </div>
        </section>
    );
};


// ------------------------------------------------------------------
// Main Editorial Page Component
// ------------------------------------------------------------------
export default function EditorialPage() {
    const heroRef = useRef(null);
    const isHeroInView = useInView(heroRef, 0.1); 

    // --- [NEW] State for engaging parallax mouse effect ---
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    // --- [NEW] Effect to track mouse movement relative to window center ---
    useEffect(() => {
        const handleMouseMove = (e) => {
            // Calculate distance from center of screen
            const xOffset = e.clientX - window.innerWidth / 2;
            const yOffset = e.clientY - window.innerHeight / 2;
            setMousePos({ x: xOffset, y: yOffset });
        };

        window.addEventListener('mousemove', handleMouseMove);
        // Cleanup listener on unmount
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    // Calculate parallax movement factors (adjust divisors to control speed)
    // Using negative values makes the image move opposite to mouse direction for depth
    const moveX = mousePos.x / -35; 
    const moveY = mousePos.y / -35;


    return (
        // Use the dedicated class for styling and header clearance
        <div className="editorial-page"> 

            {/* ------------------------------------------------
            // 1. Editorial Hero Section (Large, High Impact)
            // ------------------------------------------------ */}
            <section 
                id="editorial-hero"
                ref={heroRef}
                className={`editorial-hero ${isHeroInView ? 'is-visible' : ''}`}
            >
                {/* Text Content */}
                <div 
                    className={`animate-on-scroll slide-down`} 
                    style={{ transitionDelay: '0s', zIndex: 2, position: 'relative' }}
                >
                    <h1>The Art of Timeless Luxury.</h1>
                </div>
                <div 
                    className={`animate-on-scroll fade`} 
                    style={{ transitionDelay: '0.2s', zIndex: 2, position: 'relative' }}
                >
                    <p className="hero-subtext">
                        A curated collection of stories, craft, and inspiration.
                    </p>
                </div>

                {/* --- [UPDATED] Modernized Background Image --- 
                  Now uses inline styles for dynamic parallax movement.
                  Assumes 'img21.png' is a transparent PNG based on previous requirements.
                */}
                <div 
                    className={`hero-media fade-slide-up animate-on-scroll`}
                    style={{ 
                        backgroundImage: "url('/images/img23.png')", 
                        // [NEW] Dynamic transform based on mouse position
                        transform: `translate3d(${moveX}px, ${moveY}px, 0)`,
                        // [NEW] Ensure smooth movement for transform, while keeping opacity delay
                        transition: 'transform 0.1s ease-out, opacity 0.8s ease-out 0.4s',
                        // [NEW] Make background slightly larger so edges don't show during movement
                        backgroundSize: '110% auto',
                        backgroundPosition: 'center center',
                        // Ensure it sits behind text
                        zIndex: 1
                    }} 
                >
                    {/* High-res transparent image rendered via CSS bg */}
                </div>
            </section>

            {/* ------------------------------------------------
            // 2. Story Grid - Article 1 (Image Right)
            // ------------------------------------------------ */}
            <StoryGridBlock
                id="story-scent-architect"
                title="Chapter I: The Scent Architect"
                lead="Behind every iconic fragrance is a master perfumer—an artist who blends raw emotion with scientific precision."
                body="Our perfumers travel the globe, sourcing the rarest ingredients, from hand-picked Grasse jasmine to Madagascan vanilla. This meticulous dedication ensures every note resonates with depth and longevity."
                image="/images/img24.png"
                link="#article1-full"
                reversed={false}
                delay={0}
            />

            {/* ------------------------------------------------
            // 3. Story Grid - Article 2 (Image Left - Flipped Order)
            // ------------------------------------------------ */}
            <StoryGridBlock
                id="story-craftsmanship"
                title="Chapter II: Italian Craftsmanship"
                lead="The essence of luxury is not just in what you wear, but in how it’s made. We honor centuries of tradition."
                body="From the bespoke glass of our bottles to the hand-stitched leather on our travel cases, every element of our packaging reflects unparalleled quality. It is a tribute to the artisans who dedicate their lives to perfection."
                image="/images/img25.png"
                link="#article2-full"
                reversed={true}
                delay={0}
            />

            {/* ------------------------------------------------
            // 4. Feature Banner (Full Width)
            // ------------------------------------------------ */}
            <FeatureBanner
                id="new-collection-banner"
                title="New Scents, New Stories."
                subtext="Discover our latest release, the 'Midnight Bloom' collection."
                buttonText="Shop The Collection"
            />
        </div>
    );
}