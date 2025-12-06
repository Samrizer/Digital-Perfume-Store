import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/effect-coverflow";

const products = [
  { id: 1, name: "Product Name 1", price: "$99.00", imgClass: "product-1-img" },
  { id: 2, name: "Product Name 2", price: "$149.00", imgClass: "product-2-img" },
  { id: 3, name: "Product Name 3", price: "$299.00", imgClass: "product-3-img" },
  { id: 4, name: "Product Name 4", price: "$49.00", imgClass: "product-4-img" },
];

const ProductGrid = () => (
  <section className="product-grid-swiper-section">
    <div className="product-grid-header">
      <h2>Latest <span className="underline-text">Products</span></h2>
      <p className="sub-heading">Unveil the Essence of Luxury in Every Bottle</p>
    </div>

    <Swiper
  modules={[Navigation, EffectCoverflow]}
  effect="coverflow"
  grabCursor={true}
  centeredSlides={true}
  loop={true}
  navigation
  coverflowEffect={{ rotate: 0, stretch: 0, depth: 150, modifier: 2, slideShadows: false }}
  className="product-swiper"
  breakpoints={{
    0: {            // Mobile
      slidesPerView: 1,
      spaceBetween: 20
    },
    576: {          // Small devices
      slidesPerView: 1,
      spaceBetween: 20
    },
    768: {          // Tablets
      slidesPerView: 2,
      spaceBetween: 30
    },
    1024: {         // Laptops
      slidesPerView: 3,
      spaceBetween: 40
    },
    1200: {         // Large desktops
      slidesPerView: 4,
      spaceBetween: 50
    }
  }}
>
  {products.map(product => (
    <SwiperSlide key={product.id} className="product-slide">
      <div className={`product-img-swiper ${product.imgClass}`}></div>
      <p className="product-name">{product.name}</p>
      <p className="product-price">{product.price}</p>
      {product.id === 1 && (
        <div className="product-details-short">
          <div className="detail-icon"></div>
          <div className="detail-icon"></div>
        </div>
      )}
    </SwiperSlide>
  ))}
</Swiper>

  </section>
);

export default ProductGrid;
