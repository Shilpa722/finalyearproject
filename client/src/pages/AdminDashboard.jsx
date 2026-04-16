import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Users, Car, Calendar, IndianRupee, Plus, Trash2, Edit, CheckCircle, XCircle, TrendingUp } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';
import { format } from 'date-fns';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCarForm, setShowCarForm] = useState(false);
  const [editCar, setEditCar] = useState(null);

  const [carForm, setCarForm] = useState({
    name: '', brand: '', type: 'sedan', year: 2024, pricePerDay: '', fuel: 'petrol',
    transmission: 'manual', seats: 5, location: '', image: '', description: '', features: '',
  });

  useEffect(() => {
    fetchAll();
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [statsRes, carsRes, bookingsRes, usersRes] = await Promise.all([
        axios.get('/api/admin/stats'),
        axios.get('/api/cars'),
        axios.get('/api/bookings'),
        axios.get('/api/admin/users'),
      ]);
      setStats(statsRes.data.data);
      setCars(carsRes.data.data);
      setBookings(bookingsRes.data.data);
      setAllUsers(usersRes.data.data);
    } catch (error) {
      console.error('Failed to fetch admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCarSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = {
        ...carForm,
        pricePerDay: Number(carForm.pricePerDay),
        year: Number(carForm.year),
        seats: Number(carForm.seats),
        features: carForm.features.split(',').map(f => f.trim()).filter(Boolean),
      };

      if (editCar) {
        await axios.put(`/api/cars/${editCar._id}`, data);
        toast.success('Car updated!');
      } else {
        await axios.post('/api/cars', data);
        toast.success('Car added!');
      }
      setShowCarForm(false);
      setEditCar(null);
      resetCarForm();
      fetchAll();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save car');
    }
  };

  const handleDeleteCar = async (id) => {
    if (!window.confirm('Delete this car?')) return;
    try {
      await axios.delete(`/api/cars/${id}`);
      toast.success('Car deleted');
      fetchAll();
    } catch (error) {
      toast.error('Failed to delete car');
    }
  };

  const handleEditCar = (car) => {
    setEditCar(car);
    setCarForm({
      name: car.name, brand: car.brand, type: car.type, year: car.year,
      pricePerDay: car.pricePerDay, fuel: car.fuel, transmission: car.transmission,
      seats: car.seats, location: car.location, image: car.image,
      description: car.description, features: car.features?.join(', ') || '',
    });
    setShowCarForm(true);
  };

  const resetCarForm = () => {
    setCarForm({ name: '', brand: '', type: 'sedan', year: 2024, pricePerDay: '', fuel: 'petrol', transmission: 'manual', seats: 5, location: '', image: '', description: '', features: '' });
  };

  const handleBookingStatus = async (id, status) => {
    try {
      await axios.put(`/api/bookings/${id}/status`, { status });
      toast.success(`Booking ${status}`);
      fetchAll();
    } catch (error) {
      toast.error('Failed to update');
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await axios.delete(`/api/admin/users/${id}`);
      toast.success('User deleted');
      fetchAll();
    } catch (error) {
      toast.error('Failed to delete');
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <TrendingUp size={16} /> },
    { id: 'cars', label: 'Fleet Management', icon: <Car size={16} /> },
    { id: 'bookings', label: 'Bookings', icon: <Calendar size={16} /> },
    { id: 'users', label: 'Users', icon: <Users size={16} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-20">
      <div className="page-container">
        
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">System Administration</h1>
          <p className="mt-2 text-gray-500 font-bold uppercase tracking-widest text-xs">Manage your NextGen platform operations</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-10 overflow-x-auto pb-4 scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-6 py-3 rounded-full text-sm font-black uppercase tracking-widest transition-all ${
                activeTab === tab.id 
                  ? 'bg-black text-white shadow-xl scale-105' 
                  : 'bg-white text-gray-500 border border-gray-100 hover:bg-gray-50 hover:text-black hover:border-gray-200 shadow-sm'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* ===== Overview Tab ===== */}
        {activeTab === 'overview' && stats && (
          <div className="space-y-12 animate-in fade-in duration-500">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { label: 'Total Users', value: stats.totalUsers, icon: <Users size={28} />, bg: 'bg-blue-50', text: 'text-blue-600' },
                { label: 'Total Cars', value: stats.totalCars, icon: <Car size={28} />, bg: 'bg-emerald-50', text: 'text-emerald-600' },
                { label: 'Total Bookings', value: stats.totalBookings, icon: <Calendar size={28} />, bg: 'bg-purple-50', text: 'text-purple-600' },
                { label: 'Total Revenue', value: stats.totalRevenue ? `₹${stats.totalRevenue.toLocaleString()}` : '₹0', icon: <IndianRupee size={28} />, bg: 'bg-yellow-50', text: 'text-yellow-600' },
              ].map((stat, i) => (
                <div key={i} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm flex items-center gap-6 transition-transform hover:-translate-y-1 group">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${stat.bg} ${stat.text}`}>
                    {stat.icon}
                  </div>
                  <div>
                    <div className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1">{stat.label}</div>
                    <div className="text-3xl font-black text-gray-900">{stat.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Bookings Table */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/30">
                <h3 className="text-xl font-black text-gray-900">Recent Transactions</h3>
                <button onClick={() => setActiveTab('bookings')} className="text-xs font-black uppercase tracking-widest text-emerald-600 hover:text-emerald-700 transition-colors">View All Activities</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-[10px] uppercase bg-gray-50/50 text-gray-400 font-black tracking-[0.2em]">
                    <tr>
                      <th className="px-8 py-5">Customer</th>
                      <th className="px-8 py-5">Vehicle Model</th>
                      <th className="px-8 py-5">Status</th>
                      <th className="px-8 py-5 text-right">Transaction Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {stats.recentBookings?.map((b) => (
                      <tr key={b._id} className="hover:bg-gray-50/50 transition-colors group">
                        <td className="px-8 py-5 font-bold text-gray-900">{b.user?.name || 'Unregistered'}</td>
                        <td className="px-8 py-5 text-gray-600 font-medium">{b.car?.name || 'Legacy Data'}</td>
                        <td className="px-8 py-5">
                          <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase border tracking-widest ${
                            b.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 
                            b.status === 'cancelled' ? 'bg-red-50 text-red-700 border-red-100' : 
                            'bg-yellow-50 text-yellow-700 border-yellow-100'
                          }`}>
                            {b.status}
                          </span>
                        </td>
                        <td className="px-8 py-5 text-right font-black text-gray-900 group-hover:text-emerald-600 transition-colors">₹{b.totalPrice}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ===== Cars Tab ===== */}
        {activeTab === 'cars' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white p-6 rounded-3xl border border-gray-100 shadow-sm gap-4">
              <div>
                <h3 className="text-xl font-black text-gray-900">Fleet Management</h3>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Found {cars.length} active vehicles</p>
              </div>
              <button 
                className="bg-black text-white px-8 py-3 rounded-full font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:bg-gray-800 transition-all shadow-lg hover:shadow-black/20"
                onClick={() => { setShowCarForm(!showCarForm); setEditCar(null); resetCarForm(); }}
              >
                <Plus size={18} /> Add New Vehicle
              </button>
            </div>

            {/* Car Form */}
            {showCarForm && (
              <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-8 sm:p-10 animate-in slide-in-from-top-4 duration-300">
                <div className="flex justify-between items-center mb-8 pb-6 border-b border-gray-50">
                   <h4 className="text-2xl font-black text-gray-900 tracking-tight">{editCar ? 'Modify Vehicle Details' : 'Register New Vehicle'}</h4>
                   <button onClick={() => setShowCarForm(false)} className="text-gray-400 hover:text-red-500 transition-colors"><XCircle size={24} /></button>
                </div>
                <form onSubmit={handleCarSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Model Name *</label>
                      <input className="input-field py-4" value={carForm.name} onChange={(e) => setCarForm({ ...carForm, name: e.target.value })} required />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Brand/Make *</label>
                      <input className="input-field py-4" value={carForm.brand} onChange={(e) => setCarForm({ ...carForm, brand: e.target.value })} required />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Body Type</label>
                      <select className="input-field py-4" value={carForm.type} onChange={(e) => setCarForm({ ...carForm, type: e.target.value })} style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundPosition: 'right 1.25rem center', backgroundRepeat: 'no-repeat' }}>
                        <option value="sedan">Sedan</option><option value="suv">SUV</option><option value="hatchback">Hatchback</option>
                        <option value="luxury">Luxury</option><option value="sports">Sports</option><option value="mpv">MPV</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Year</label>
                      <input type="number" className="input-field py-4" value={carForm.year} onChange={(e) => setCarForm({ ...carForm, year: e.target.value })} />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Price Per Day (₹) *</label>
                      <input type="number" className="input-field py-4" value={carForm.pricePerDay} onChange={(e) => setCarForm({ ...carForm, pricePerDay: e.target.value })} required />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Base Location *</label>
                      <input className="input-field py-4" value={carForm.location} onChange={(e) => setCarForm({ ...carForm, location: e.target.value })} required />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Fuel Type</label>
                      <select className="input-field py-4" value={carForm.fuel} onChange={(e) => setCarForm({ ...carForm, fuel: e.target.value })} style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundPosition: 'right 1.25rem center', backgroundRepeat: 'no-repeat' }}>
                        <option value="petrol">Petrol</option><option value="diesel">Diesel</option><option value="electric">Electric</option><option value="hybrid">Hybrid</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Transmission</label>
                      <select className="input-field py-4" value={carForm.transmission} onChange={(e) => setCarForm({ ...carForm, transmission: e.target.value })} style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundPosition: 'right 1.25rem center', backgroundRepeat: 'no-repeat' }}>
                        <option value="manual">Manual</option><option value="automatic">Automatic</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Seats</label>
                      <input type="number" className="input-field py-4" value={carForm.seats} onChange={(e) => setCarForm({ ...carForm, seats: e.target.value })} />
                    </div>
                    <div className="sm:col-span-2 lg:col-span-3">
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Image Catalog URL</label>
                      <input className="input-field py-4" value={carForm.image} onChange={(e) => setCarForm({ ...carForm, image: e.target.value })} placeholder="https://images.unsplash.com/..." />
                    </div>
                    <div className="sm:col-span-2 lg:col-span-3">
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Marketing Description</label>
                      <textarea className="input-field min-h-[120px] py-4" value={carForm.description} onChange={(e) => setCarForm({ ...carForm, description: e.target.value })} placeholder="Highlight key selling points..." />
                    </div>
                    <div className="sm:col-span-2 lg:col-span-3">
                      <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-3">Key Features (Use commas to separate)</label>
                      <input className="input-field py-4" value={carForm.features} onChange={(e) => setCarForm({ ...carForm, features: e.target.value })} placeholder="GPS, Sunroof, Leather Seats, 360 Camera" />
                    </div>
                  </div>
                  <div className="flex gap-4 mt-12 pt-8 border-t border-gray-50">
                    <button type="submit" className="bg-black text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-xs hover:bg-gray-800 transition-all shadow-xl hover:shadow-black/30">{editCar ? 'Apply Updates' : 'Confirm Registration'}</button>
                    <button type="button" className="bg-white text-gray-400 border border-gray-100 px-10 py-4 rounded-full font-black uppercase tracking-widest text-xs hover:bg-gray-50 hover:text-black transition-all" onClick={() => { setShowCarForm(false); setEditCar(null); }}>Abort</button>
                  </div>
                </form>
              </div>
            )}

            {/* Cars Table */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-[10px] uppercase bg-gray-50/50 text-gray-400 font-black tracking-[0.2em]">
                    <tr>
                      <th className="px-8 py-5">Vehicle Snapshot</th>
                      <th className="px-8 py-5">Category</th>
                      <th className="px-8 py-5">Location</th>
                      <th className="px-8 py-5">Daily Rate</th>
                      <th className="px-8 py-5 text-right">Operations</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {cars.map((car) => (
                      <tr key={car._id} className="hover:bg-gray-50/30 transition-colors group">
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-6">
                            <div className="w-20 h-14 bg-gray-50 rounded-xl flex items-center justify-center overflow-hidden border border-gray-100 group-hover:scale-105 transition-transform">
                              <img src={car.image} alt="" className="w-full h-full object-contain p-2" onError={(e) => { e.target.src = 'https://placehold.co/100x60/f3f4f6/111827?text=Car'; }} />
                            </div>
                            <div>
                              <div className="font-black text-gray-900 tracking-tight">{car.name}</div>
                              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{car.brand}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-5">
                           <span className="inline-block px-3 py-1 bg-gray-50 text-gray-600 rounded-lg text-[10px] font-black uppercase tracking-widest border border-gray-100">{car.type}</span>
                        </td>
                        <td className="px-8 py-5 text-gray-500 font-bold">{car.location}</td>
                        <td className="px-8 py-5 font-black text-gray-900">₹{car.pricePerDay}</td>
                        <td className="px-8 py-5 text-right">
                          <div className="flex justify-end gap-3">
                            <button onClick={() => handleEditCar(car)} className="text-gray-400 hover:text-black bg-gray-50 p-3 rounded-2xl transition-all border border-transparent hover:border-gray-200"><Edit size={18} /></button>
                            <button onClick={() => handleDeleteCar(car._id)} className="text-gray-400 hover:text-red-500 bg-red-50/30 p-3 rounded-2xl transition-all border border-transparent hover:border-red-100"><Trash2 size={18} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ===== Bookings Tab ===== */}
        {activeTab === 'bookings' && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden animate-in fade-in duration-500">
            <div className="px-8 py-6 border-b border-gray-100 bg-gray-50/20">
              <h3 className="text-xl font-black text-gray-900">Platform Bookings History</h3>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Total {bookings.length} reservations logged</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-[10px] uppercase bg-gray-50/50 text-gray-400 font-black tracking-[0.2em]">
                  <tr className="border-b border-gray-100">
                    <th className="px-8 py-5">Customer Account</th>
                    <th className="px-8 py-5">Assigned Vehicle</th>
                    <th className="px-8 py-5">Rental Window</th>
                    <th className="px-8 py-5">Transaction Value</th>
                    <th className="px-8 py-5">Current Status</th>
                    <th className="px-8 py-5 text-right">Control Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {bookings.map((b) => (
                    <tr key={b._id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-8 py-5">
                        <div className="font-black text-gray-900 tracking-tight">{b.user?.name || 'Deleted User'}</div>
                        <div className="text-[10px] font-bold text-gray-400 tracking-wider lowercase">{b.user?.email || 'N/A'}</div>
                      </td>
                      <td className="px-8 py-5 font-bold text-gray-700">{b.car?.name || 'Inventory Item Removed'}</td>
                      <td className="px-8 py-5 text-[10px] font-black text-gray-500 uppercase tracking-widest leading-loose">
                        {b.pickupDate ? format(new Date(b.pickupDate), 'dd MMM') : '--'} <span className="text-gray-200">/</span> {b.returnDate ? format(new Date(b.returnDate), 'dd MMM yyyy') : '--'}
                      </td>
                      <td className="px-8 py-5 font-black text-gray-900 tracking-tight">₹{b.totalPrice}</td>
                      <td className="px-8 py-5">
                        <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                          b.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 
                          b.status === 'cancelled' ? 'bg-red-50 text-red-700 border-red-100' : 
                          b.status === 'completed' ? 'bg-blue-50 text-blue-700 border-blue-100' : 
                          'bg-yellow-50 text-yellow-700 border-yellow-100'
                        }`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <div className="flex justify-end gap-3">
                          {b.status === 'pending' && (
                            <button onClick={() => handleBookingStatus(b._id, 'confirmed')} title="Approve Reservation" className="p-3 text-emerald-600 hover:bg-emerald-50 rounded-2xl transition-all border border-transparent hover:border-emerald-100"><CheckCircle size={20} /></button>
                          )}
                          {(b.status === 'pending' || b.status === 'confirmed') && (
                            <button onClick={() => handleBookingStatus(b._id, 'cancelled')} title="Reject/Void Request" className="p-3 text-red-600 hover:bg-red-50 rounded-2xl transition-all border border-transparent hover:border-red-100"><XCircle size={20} /></button>
                          )}
                          {b.status === 'confirmed' && (
                            <button onClick={() => handleBookingStatus(b._id, 'completed')} title="Finalize Rental" className="p-3 text-blue-600 hover:bg-blue-50 rounded-2xl transition-all border border-transparent hover:border-blue-100"><CheckCircle size={20} /></button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===== Users Tab ===== */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden animate-in fade-in duration-500">
            <div className="px-8 py-6 border-b border-gray-100 bg-gray-50/20">
              <h3 className="text-xl font-black text-gray-900">User Directory</h3>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Total {allUsers.length} verified accounts</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-[10px] uppercase bg-gray-50/50 text-gray-400 font-black tracking-[0.2em]">
                  <tr className="border-b border-gray-100">
                    <th className="px-8 py-5">Full Member Name</th>
                    <th className="px-8 py-5">Email Address</th>
                    <th className="px-8 py-5">Access Permission</th>
                    <th className="px-8 py-5">Registration Date</th>
                    <th className="px-8 py-5 text-right">Management</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {allUsers.map((u) => (
                    <tr key={u._id} className="hover:bg-gray-50/50 transition-colors group">
                      <td className="px-8 py-5 font-black text-gray-900 tracking-tight">{u.name}</td>
                      <td className="px-8 py-5 text-gray-600 font-medium">{u.email}</td>
                      <td className="px-8 py-5">
                        <span className={`inline-flex px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                          u.role === 'admin' ? 'bg-purple-50 text-purple-700 border-purple-100' : 'bg-gray-50 text-gray-600 border-gray-100'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-[10px] font-black text-gray-400 uppercase tracking-widest">{u.createdAt ? format(new Date(u.createdAt), 'dd MMM yyyy') : '--'}</td>
                      <td className="px-8 py-5 text-right">
                        {u.role !== 'admin' && (
                          <div className="flex justify-end">
                            <button onClick={() => handleDeleteUser(u._id)} title="Purge Account" className="p-3 text-red-500 hover:bg-red-50 rounded-2xl transition-all border border-transparent hover:border-red-100"><Trash2 size={20} /></button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
