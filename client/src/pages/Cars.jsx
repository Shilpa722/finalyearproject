// ===== Cars List Page =====
// Browse all cars with filters

import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import axios from 'axios';
import CarCard from '../components/CarCard';
import { motion } from 'framer-motion';

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    location: searchParams.get('location') || '',
    type: searchParams.get('type') || '',
    fuel: searchParams.get('fuel') || '',
    transmission: searchParams.get('transmission') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
  });

  useEffect(() => {
    fetchCars();
  }, [searchParams]);

  const fetchCars = async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries([...searchParams]);
      const res = await axios.get('/api/cars', { params });
      setCars(res.data.data);
    } catch (error) {
      console.error('Failed to fetch cars:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    setSearchParams(params);
    setShowFilters(false);
  };

  const clearFilters = () => {
    setFilters({ search: '', location: '', type: '', fuel: '', transmission: '', minPrice: '', maxPrice: '' });
    setSearchParams({});
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="min-h-screen pt-20" style={{ background: 'var(--dark-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold gradient-text">Browse Cars</h1>
            <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>
              {loading ? 'Loading...' : `${cars.length} cars found`}
            </p>
          </div>
          <button
            className="btn-secondary flex items-center gap-2"
            style={{ padding: '10px 20px', fontSize: '0.85rem', position: 'relative' }}
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={16} /> Filters
            {activeFilterCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full text-xs flex items-center justify-center" style={{ background: 'var(--primary)', color: 'white' }}>
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="glass-card p-6 mb-8"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Filters</h3>
              <div className="flex gap-2">
                <button onClick={clearFilters} className="text-sm" style={{ color: 'var(--danger)', background: 'none', border: 'none', cursor: 'pointer' }}>Clear All</button>
                <button onClick={() => setShowFilters(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={20} /></button>
              </div>
            </div>
            <form onSubmit={applyFilters}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Search</label>
                  <input type="text" name="search" className="input-field" placeholder="Car name or brand" value={filters.search} onChange={handleFilterChange} />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Location</label>
                  <input type="text" name="location" className="input-field" placeholder="City" value={filters.location} onChange={handleFilterChange} />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Type</label>
                  <select name="type" className="input-field" value={filters.type} onChange={handleFilterChange}>
                    <option value="">All</option>
                    <option value="sedan">Sedan</option>
                    <option value="suv">SUV</option>
                    <option value="hatchback">Hatchback</option>
                    <option value="luxury">Luxury</option>
                    <option value="sports">Sports</option>
                    <option value="mpv">MPV</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Fuel</label>
                  <select name="fuel" className="input-field" value={filters.fuel} onChange={handleFilterChange}>
                    <option value="">All</option>
                    <option value="petrol">Petrol</option>
                    <option value="diesel">Diesel</option>
                    <option value="electric">Electric</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Transmission</label>
                  <select name="transmission" className="input-field" value={filters.transmission} onChange={handleFilterChange}>
                    <option value="">All</option>
                    <option value="manual">Manual</option>
                    <option value="automatic">Automatic</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Min Price/Day</label>
                  <input type="number" name="minPrice" className="input-field" placeholder="₹0" value={filters.minPrice} onChange={handleFilterChange} />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Max Price/Day</label>
                  <input type="number" name="maxPrice" className="input-field" placeholder="₹10000" value={filters.maxPrice} onChange={handleFilterChange} />
                </div>
                <div className="flex items-end">
                  <button type="submit" className="btn-primary w-full justify-center" style={{ padding: '12px' }}>
                    <Search size={16} /> Apply Filters
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        )}

        {/* Cars Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="spinner"></div>
          </div>
        ) : cars.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl" style={{ color: 'var(--text-muted)' }}>No cars found matching your criteria.</p>
            <button onClick={clearFilters} className="btn-primary mt-4">Clear Filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {cars.map((car, i) => (
              <motion.div
                key={car._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <CarCard car={car} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Cars;
