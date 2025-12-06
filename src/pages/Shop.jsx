import React, { useRef, useState, useEffect } from 'react';
import './Home.css'; // Ensure Home.css is imported for styling

// --- Custom Hook for Scroll Animation (Same as used in About.jsx) ---
const useInView = (ref, threshold = 0.1) => {
    const [isInView, setIsInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    // Stop observing once it's visible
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

// --- Placeholder Product Data (Matching the Luxury Theme in the video) ---
const products = [
    {
        id: 1,
        name: 'Gabrielle Essence',
        price: '£120.00',
        description: 'A radiant and elegant floral fragrance with jasmine and ylang-ylang.',
        image: '/images/img10.png', 
        category: 'Fragrance',
    },
    {
        id: 2,
        name: 'N°5 Eau de Parfum',
        price: '£150.00',
        description: 'The iconic, timeless floral bouquet. The very essence of femininity.',
        image: '/images/img11.png', 
        category: 'Fragrance',
    },
    {
        id: 3,
        name: 'Coco Mademoiselle',
        price: '£135.00',
        description: 'An amber, fresh, and sensual composition for the captivating woman.',
        image: '/images/img12.png', 
        category: 'Fragrance',
    },
    {
        id: 4,
        name: 'Le Vernis Nail Colour',
        price: '£25.00',
        description: 'Long-wear, high-shine nail polish in classic, elegant shades. dhjgjhsagcjh sdhshdj dsbcjcjg',
        image: '/images/img13.png', 
        category: 'Beauty',
    },
    // Adding more products to demonstrate the staggered grid effect
    { id: 5, name: 'Chance Eau Tendre', price: '£95.00', description: 'A tender and delicate fragrance with an undeniably optimistic scent.', image: '/images/img14.png', category: 'Fragrance' },
    
];

// --- Reusable Product Card Component ---
const ProductCard = ({ product, index }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, 0.1); // Triggers when 10% of element is visible

    // Calculate a staggered delay based on the card's position (index)
    // The delay should increase slightly for each subsequent card for the staggered effect.
    // E.g., Card 1: 0s, Card 2: 0.05s, Card 3: 0.1s, etc.
    const delay = index * 0.05; 

    return (
        <div 
            ref={ref}
            className={`product-card fade-slide-up ${isInView ? 'animate-in' : ''}`}
            // Apply the calculated delay as an inline style
            style={{ transitionDelay: `${delay}s` }}
        >
            <div 
                className="product-image-container"
                aria-label={`Image of ${product.name}`}
            >
                <img 
                    src={product.image} 
                    alt={product.name} 
                    className="product-image" 
                    onError={(e) => { e.target.onerror = null; e.target.src="https://placehold.co/400x400/ccc/555?text=Image+Missing" }}
                />
            </div>
            <div className="product-info">
                <p className="product-category">{product.category}</p>
                <h3 className="product-name-shop">{product.name}</h3>
                <p className="product-description-shop">{product.description}</p>
                <p className="product-price-shop">{product.price}</p>
                <button className="btn-shop">Add to Bag</button>
            </div>
        </div>
    );
};

// --- Main Shop Component ---
const Shop = () => {
    const shopHeaderRef = useRef(null);
    const isShopHeaderInView = useInView(shopHeaderRef, 0.1);
    
    return (
        <div className="content-main-area"> 
            <section id='shop'>
                <div 
                    ref={shopHeaderRef}
                    className={`shop-header ${isShopHeaderInView ? 'animate-in' : ''}`}
                >
                    <h1 className="fade-slide-up" style={{ transitionDelay: '0s' }}>
                        The Signature Collection
                    </h1>
                    <p className="fade-slide-up" style={{ transitionDelay: '0.1s' }}>
                        Discover our curated selection of timeless luxury products, crafted for elegance and distinction.
                    </p>
                </div>
                
                <div className="product-grid-shop">
                    {/* Pass index to ProductCard for staggering the animation */}
                    {products.map((product, index) => (
                        <ProductCard key={product.id} product={product} index={index} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Shop;