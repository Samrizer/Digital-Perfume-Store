import React, { useState } from 'react';
import './Stores.css';

const Stores = () => {
  const [selectedStore, setSelectedStore] = useState(null);
  const [filterRegion, setFilterRegion] = useState('all');

  // Sample store data
  const storesData = [
    {
      id: 1,
      name: 'Downtown Luxury',
      region: 'north',
      address: '123 Main Street, New York, NY 10001',
      phone: '(555) 123-4567',
      email: 'downtown@perfumeshop.com',
      hours: 'Mon-Sat: 10am-8pm, Sun: 11am-6pm',
      image: './images/img26.png',
      coordinates: { lat: 40.7128, lng: -74.0060 }
    },
    {
      id: 2,
      name: 'Boutique Heights',
      region: 'east',
      address: '456 Park Avenue, Boston, MA 02101',
      phone: '(555) 234-5678',
      email: 'heights@perfumeshop.com',
      hours: 'Mon-Sun: 10am-9pm',
      image: './images/img27.png',
      coordinates: { lat: 42.3601, lng: -71.0589 }
    },
    {
      id: 3,
      name: 'Elegant West',
      region: 'west',
      address: '789 Sunset Boulevard, Los Angeles, CA 90001',
      phone: '(555) 345-6789',
      email: 'west@perfumeshop.com',
      hours: 'Mon-Sat: 9am-8pm, Sun: 10am-7pm',
      image: './images/img28.png',
      coordinates: { lat: 34.0522, lng: -118.2437 }
    },
    {
      id: 4,
      name: 'Prestige Central',
      region: 'central',
      address: '321 Michigan Avenue, Chicago, IL 60601',
      phone: '(555) 456-7890',
      email: 'central@perfumeshop.com',
      hours: 'Mon-Sat: 10am-8pm, Sun: 11am-7pm',
      image: 'https://via.placeholder.com/400x300?text=Prestige+Central',
      coordinates: { lat: 41.8781, lng: -87.6298 }
    },
    {
      id: 5,
      name: 'South Pearl',
      region: 'south',
      address: '654 Peachtree Street, Atlanta, GA 30303',
      phone: '(555) 567-8901',
      email: 'pearl@perfumeshop.com',
      hours: 'Mon-Sat: 10am-9pm, Sun: 12pm-6pm',
      image: 'https://via.placeholder.com/400x300?text=South+Pearl',
      coordinates: { lat: 33.7490, lng: -84.3880 }
    },
    {
      id: 6,
      name: 'International Hub',
      region: 'east',
      address: '987 Collins Avenue, Miami, FL 33139',
      phone: '(555) 678-9012',
      email: 'hub@perfumeshop.com',
      hours: 'Mon-Sun: 10am-10pm',
      image: 'https://via.placeholder.com/400x300?text=International+Hub',
      coordinates: { lat: 25.7617, lng: -80.1918 }
    }
  ];

  const regions = [
    { value: 'all', label: 'All Regions' },
    { value: 'north', label: 'North' },
    { value: 'south', label: 'South' },
    { value: 'east', label: 'East' },
    { value: 'west', label: 'West' },
    { value: 'central', label: 'Central' }
  ];

  // Filter stores based on selected region
  const filteredStores = filterRegion === 'all' 
    ? storesData 
    : storesData.filter(store => store.region === filterRegion);

  const handleStoreClick = (store) => {
    setSelectedStore(selectedStore?.id === store.id ? null : store);
  };

  return (
    <div className="stores-container">
      {/* Page Header */}
      <div className="stores-header">
        <h1>Our Stores</h1>
        <p>Visit us at one of our premium perfume boutiques worldwide</p>
      </div>

      {/* Filter Section */}
      <div className="stores-filter">
        <h3>Filter by Region:</h3>
        <div className="filter-buttons">
          {regions.map(region => (
            <button
              key={region.value}
              className={`filter-btn ${filterRegion === region.value ? 'active' : ''}`}
              onClick={() => setFilterRegion(region.value)}
            >
              {region.label}
            </button>
          ))}
        </div>
      </div>

      {/* Store Results Counter */}
      <div className="results-info">
        <p>Showing {filteredStores.length} store{filteredStores.length !== 1 ? 's' : ''}</p>
      </div>

      {/* Stores Grid */}
      <div className="stores-grid">
        {filteredStores.map(store => (
          <div
            key={store.id}
            className={`store-card ${selectedStore?.id === store.id ? 'expanded' : ''}`}
            onClick={() => handleStoreClick(store)}
          >
            {/* Store Image */}
            <div className="store-image">
              <img src={store.image} alt={store.name} />
              <div className="region-badge">{store.region.toUpperCase()}</div>
            </div>

            {/* Store Basic Info */}
            <div className="store-info">
              <h2>{store.name}</h2>
              <p className="store-address">{store.address}</p>

              {/* Expandable Details */}
              <div className="store-details">
                <div className="detail-item">
                  <span className="detail-label">Phone:</span>
                  <a href={`tel:${store.phone}`}>{store.phone}</a>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Email:</span>
                  <a href={`mailto:${store.email}`}>{store.email}</a>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Hours:</span>
                  <span>{store.hours}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="store-actions">
                <button className="btn-primary">Get Directions</button>
                <button className="btn-secondary">Schedule Visit</button>
              </div>
            </div>

            {/* Expand Icon */}
            <div className="expand-icon">
              {selectedStore?.id === store.id ? '−' : '+'}
            </div>
          </div>
        ))}
      </div>

      {/* No Results Message */}
      {filteredStores.length === 0 && (
        <div className="no-results">
          <p>No stores found in this region. Please try another filter.</p>
        </div>
      )}

      {/* Store Locator Info */}
      <div className="store-locator-info">
        <h2>Can't Find Your Store?</h2>
        <p>Use our interactive store locator or contact our customer service team</p>
        <button className="btn-large">
          <span>📍</span> Open Store Locator Map
        </button>
      </div>
    </div>
  );
};

export default Stores;