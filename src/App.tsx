import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar';
import Filters from './components/Filters';
import type { Property } from './api/properties';
import { fetchProperties } from './api/properties';

import './App.css'
import PropertyCard from './components/propertycard';

function App() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [filter, setFilter] = useState({ price: '', type: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [maxPrice, setMaxPrice] = useState(0);

  useEffect(() => {
    async function getProperties() {
      const data = await fetchProperties();
      if (data && data.length > 0) {
        setProperties(data);
        setFilteredProperties(data);
        setError(null);
      } else {
        setError('No properties found');
        return;
      }
      setLoading(false);
    }
    getProperties();
  }, []);

  useEffect(() => {
    if (properties.length > 0) {
      const max = Math.max(...properties.map(p => p.price));
      setMaxPrice(max);
    }
  }, [properties]);

  useEffect(() => {
    if (properties.length === 0) return;
    console.log('Applying filters:', filter, searchTerm);
    const filtered = applyFilters(properties);
    setFilteredProperties(filtered);
  }, [filter, searchTerm]);

  const searchProperties = (searchTerm: string) => {
    setSearchTerm(searchTerm);
  }

  const filterProperties = (type: string, value?: string) => {
    setFilter({
      ...filter,
      [type]: value 
    });
  }

  const applyFilters = (properties: Property[]) => {
    let filtered = properties;
    filtered = (searchTerm && searchTerm.trim() !== '') ? filtered.filter(p => p.address.toLowerCase().includes(searchTerm.toLowerCase())) : filtered;
    filtered = (filter.price) ? filtered.filter(p => p.price <= parseInt(filter.price)) : filtered;
    filtered = (filter.type) ? filtered.filter(p => p.type === filter.type) : filtered;
    
    return filtered;
  }

  const handleToggleFavorite = (id: string) => {
    if (favorites.has(id)) {
      setFavorites(prev => {
        const newFavorites = new Set(prev);
        newFavorites.delete(id);
        return newFavorites;
      })
    } else {
      setFavorites(prev => new Set(prev).add(id));
    }
    
  };
  const LoadingState = () => (
    <div className="loading">
      <p>Loading properties...</p>
    </div>
  );

  const ErrorState = () => (
    <div className="error-mesage">
      <p>{error}</p>
    </div>
  );

  return (
    <section className="stack">
      <div id="header">
        <h1>Real Estate Listings</h1>
        <h2>Find your dream home</h2>
        <button id="favorites-button">
          Favorites ({favorites.size})
        </button>
      </div>
      <div id="property-list">
        <div id="filters">
          <SearchBar onSearch={searchProperties} />
          <Filters maxPrice={maxPrice} onFilter={filterProperties} />
        </div>
        <div id="properties">
          {loading ? (
            <LoadingState />
          ) : (
            error ? <ErrorState /> : (
              filteredProperties.map((property) => (
                <PropertyCard
                   key={property.id}
                   property={property}
                   isFavorite={favorites.has(property.id)}
                   onToggleFavorite={handleToggleFavorite}
                />
              ))
            )
          )}
        </div>
      </div>
    </section>
  )
}

export default App
