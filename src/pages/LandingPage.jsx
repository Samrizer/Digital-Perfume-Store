import React from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import Editorial from '../components/Editorial';
import ProductGrid from '../components/ProductGrid';
import Banner from '../components/Banner';
import Footer from '../components/Footer';

const LandingPage = () => {
    return (
        <>
            <Header />
            <main>
                <HeroSection />
                <Editorial />
                <ProductGrid />
                <Banner />
            </main>
            <Footer />
        </>
    );
};

export default LandingPage;