import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import axios from 'axios';
import CarCard from '../components/CarCard';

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
    <div className="bg-gray-50 min-h-screen pt-28 pb-20">
      <div className="page-container">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-gray-900 tracking-tight">Browse Fleet</h1>
            <p className="mt-2 text-gray-500 font-bold uppercase tracking-widest text-xs">
              {loading ? 'Finding vehicles...' : `${cars.length} vehicles found`}
            </p>
          </div>
          <button
            className="btn-secondary relative rounded-full px-6 shadow-sm hover:shadow-md"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal size={18} /> Filters
            {activeFilterCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full text-[11px] font-black flex items-center justify-center bg-emerald-600 text-white shadow-sm border-2 border-white">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-2xl border border-gray-100 mb-12 transition-all animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex items-center justify-between mb-8 border-b border-gray-100 pb-6">
              <h3 className="text-xl font-black text-gray-900">Advanced Search</h3>
              <div className="flex gap-6 items-center">
                <button onClick={clearFilters} className="text-xs font-black uppercase tracking-widest text-red-600 hover:text-red-700 transition-colors">Clear All</button>
                <button onClick={() => setShowFilters(false)} className="text-gray-400 hover:text-gray-900 transition-colors"><X size={24} /></button>
              </div>
            </div>
            
            <form onSubmit={applyFilters}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Keyword</label>
                  <input type="text" name="search" className="input-field py-4" placeholder="Car name or brand" value={filters.search} onChange={handleFilterChange} />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Location</label>
                  <input type="text" name="location" className="input-field py-4" placeholder="City" value={filters.location} onChange={handleFilterChange} />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Body Type</label>
                  <select name="type" className="input-field py-4" value={filters.type} onChange={handleFilterChange} style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundPosition: 'right 1.25rem center', backgroundRepeat: 'no-repeat' }}>
                    <option value="">All Types</option>
                    <option value="sedan">Sedan</option>
                    <option value="suv">SUV</option>
                    <option value="hatchback">Hatchback</option>
                    <option value="luxury">Luxury</option>
                    <option value="sports">Sports</option>
                    <option value="mpv">MPV</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Fuel</label>
                  <select name="fuel" className="input-field py-4" value={filters.fuel} onChange={handleFilterChange} style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundPosition: 'right 1.25rem center', backgroundRepeat: 'no-repeat' }}>
                    <option value="">Any Fuel</option>
                    <option value="petrol">Petrol</option>
                    <option value="diesel">Diesel</option>
                    <option value="electric">Electric</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Transmission</label>
                  <select name="transmission" className="input-field py-4" value={filters.transmission} onChange={handleFilterChange} style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundPosition: 'right 1.25rem center', backgroundRepeat: 'no-repeat' }}>
                    <option value="">Any Gearbox</option>
                    <option value="manual">Manual</option>
                    <option value="automatic">Automatic</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Min Price</label>
                  <input type="number" name="minPrice" className="input-field py-4" placeholder="₹0" value={filters.minPrice} onChange={handleFilterChange} />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-gray-400 mb-3">Max Price</label>
                  <input type="number" name="maxPrice" className="input-field py-4" placeholder="₹10000+" value={filters.maxPrice} onChange={handleFilterChange} />
                </div>
                <div className="flex items-end">
                  <button type="submit" className="w-full bg-black text-white py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-gray-800 transition-all flex items-center justify-center gap-3 shadow-lg">
                    <Search size={18} /> Apply filters
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        {/* Cars Grid */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-40">
            <div className="w-16 h-16 border-4 border-gray-100 border-t-black rounded-full animate-spin mb-4"></div>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Loading fleet...</p>
          </div>
        ) : cars.length === 0 ? (
          <div className="text-center py-40 bg-white rounded-3xl border border-gray-100 shadow-sm mt-8">
            <h3 className="text-3xl font-black text-gray-900 mb-3 tracking-tight">No vehicles found</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto font-medium">We couldn't find any vehicles matching your current selection. Try broadening your filters.</p>
            <button onClick={clearFilters} className="btn-secondary rounded-full px-8 py-3">Reset Search</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {cars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Cars;
