// ===== Admin Dashboard Page =====
// Admin panel to manage cars, bookings, and view analytics

import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Users, Car, Calendar, IndianRupee, Plus, Trash2, Edit, Eye, CheckCircle, XCircle, TrendingUp } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';
import { motion } from 'framer-motion';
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

  // Car CRUD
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
    { id: 'cars', label: 'Cars', icon: <Car size={16} /> },
    { id: 'bookings', label: 'Bookings', icon: <Calendar size={16} /> },
    { id: 'users', label: 'Users', icon: <Users size={16} /> },
  ];

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--dark-bg)' }}><div className="spinner"></div></div>;
  }

  return (
    <div className="min-h-screen pt-20" style={{ background: 'var(--dark-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold gradient-text">Admin Dashboard</h1>
          <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>Manage your NextGen platform</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all"
              style={{
                background: activeTab === tab.id ? 'var(--gradient-primary)' : 'var(--dark-card)',
                color: activeTab === tab.id ? 'white' : 'var(--text-secondary)',
                border: activeTab === tab.id ? 'none' : '1px solid var(--dark-border)',
                cursor: 'pointer',
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* ===== Overview Tab ===== */}
        {activeTab === 'overview' && stats && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Total Users', value: stats.totalUsers, icon: <Users size={24} />, color: 'var(--primary-light)' },
                { label: 'Total Cars', value: stats.totalCars, icon: <Car size={24} />, color: 'var(--accent)' },
                { label: 'Total Bookings', value: stats.totalBookings, icon: <Calendar size={24} />, color: 'var(--success)' },
                { label: 'Revenue', value: `₹${stats.totalRevenue?.toLocaleString()}`, icon: <IndianRupee size={24} />, color: 'var(--warning)' },
              ].map((stat, i) => (
                <div key={i} className="glass-card p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: `${stat.color}15`, color: stat.color }}>
                      {stat.icon}
                    </div>
                  </div>
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm" style={{ color: 'var(--text-muted)' }}>{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Recent Bookings */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold mb-4">Recent Bookings</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--dark-border)' }}>
                      <th className="text-left py-3 px-3 font-medium" style={{ color: 'var(--text-muted)' }}>User</th>
                      <th className="text-left py-3 px-3 font-medium" style={{ color: 'var(--text-muted)' }}>Car</th>
                      <th className="text-left py-3 px-3 font-medium" style={{ color: 'var(--text-muted)' }}>Status</th>
                      <th className="text-right py-3 px-3 font-medium" style={{ color: 'var(--text-muted)' }}>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentBookings?.map((b) => (
                      <tr key={b._id} style={{ borderBottom: '1px solid var(--dark-border)' }}>
                        <td className="py-3 px-3">{b.user?.name || 'N/A'}</td>
                        <td className="py-3 px-3">{b.car?.name || 'N/A'}</td>
                        <td className="py-3 px-3">
                          <span className={`badge ${b.status === 'confirmed' ? 'badge-success' : b.status === 'cancelled' ? 'badge-danger' : 'badge-warning'}`}>
                            {b.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right font-semibold">₹{b.totalPrice}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}

        {/* ===== Cars Tab ===== */}
        {activeTab === 'cars' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between mb-6">
              <h3 className="text-lg font-semibold">Manage Cars ({cars.length})</h3>
              <button className="btn-primary" style={{ padding: '8px 20px', fontSize: '0.85rem' }}
                onClick={() => { setShowCarForm(!showCarForm); setEditCar(null); resetCarForm(); }}>
                <Plus size={16} /> Add Car
              </button>
            </div>

            {/* Car Form */}
            {showCarForm && (
              <div className="glass-card p-6 mb-6">
                <h4 className="text-lg font-semibold mb-4">{editCar ? 'Edit Car' : 'Add New Car'}</h4>
                <form onSubmit={handleCarSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Name *</label>
                      <input className="input-field" value={carForm.name} onChange={(e) => setCarForm({ ...carForm, name: e.target.value })} required />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Brand *</label>
                      <input className="input-field" value={carForm.brand} onChange={(e) => setCarForm({ ...carForm, brand: e.target.value })} required />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Type</label>
                      <select className="input-field" value={carForm.type} onChange={(e) => setCarForm({ ...carForm, type: e.target.value })}>
                        <option value="sedan">Sedan</option><option value="suv">SUV</option><option value="hatchback">Hatchback</option>
                        <option value="luxury">Luxury</option><option value="sports">Sports</option><option value="mpv">MPV</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Year</label>
                      <input type="number" className="input-field" value={carForm.year} onChange={(e) => setCarForm({ ...carForm, year: e.target.value })} />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Price/Day (₹) *</label>
                      <input type="number" className="input-field" value={carForm.pricePerDay} onChange={(e) => setCarForm({ ...carForm, pricePerDay: e.target.value })} required />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Location *</label>
                      <input className="input-field" value={carForm.location} onChange={(e) => setCarForm({ ...carForm, location: e.target.value })} required />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Fuel</label>
                      <select className="input-field" value={carForm.fuel} onChange={(e) => setCarForm({ ...carForm, fuel: e.target.value })}>
                        <option value="petrol">Petrol</option><option value="diesel">Diesel</option><option value="electric">Electric</option><option value="hybrid">Hybrid</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Transmission</label>
                      <select className="input-field" value={carForm.transmission} onChange={(e) => setCarForm({ ...carForm, transmission: e.target.value })}>
                        <option value="manual">Manual</option><option value="automatic">Automatic</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Seats</label>
                      <input type="number" className="input-field" value={carForm.seats} onChange={(e) => setCarForm({ ...carForm, seats: e.target.value })} />
                    </div>
                    <div className="sm:col-span-2 lg:col-span-3">
                      <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Image URL</label>
                      <input className="input-field" value={carForm.image} onChange={(e) => setCarForm({ ...carForm, image: e.target.value })} placeholder="https://..." />
                    </div>
                    <div className="sm:col-span-2 lg:col-span-3">
                      <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Description</label>
                      <input className="input-field" value={carForm.description} onChange={(e) => setCarForm({ ...carForm, description: e.target.value })} />
                    </div>
                    <div className="sm:col-span-2 lg:col-span-3">
                      <label className="block text-xs font-medium mb-1" style={{ color: 'var(--text-muted)' }}>Features (comma separated)</label>
                      <input className="input-field" value={carForm.features} onChange={(e) => setCarForm({ ...carForm, features: e.target.value })} placeholder="AC, Sunroof, ABS" />
                    </div>
                  </div>
                  <div className="flex gap-3 mt-6">
                    <button type="submit" className="btn-primary">{editCar ? 'Update Car' : 'Add Car'}</button>
                    <button type="button" className="btn-secondary" onClick={() => { setShowCarForm(false); setEditCar(null); }}>Cancel</button>
                  </div>
                </form>
              </div>
            )}

            {/* Cars Table */}
            <div className="glass-card overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--dark-border)' }}>
                    <th className="text-left py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>Car</th>
                    <th className="text-left py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>Type</th>
                    <th className="text-left py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>Location</th>
                    <th className="text-left py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>Price/Day</th>
                    <th className="text-center py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {cars.map((car) => (
                    <tr key={car._id} style={{ borderBottom: '1px solid var(--dark-border)' }} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img src={car.image} alt="" className="w-12 h-8 object-cover rounded" onError={(e) => { e.target.src = 'https://placehold.co/50x30/1e293b/6366f1?text=Car'; }} />
                          <div>
                            <div className="font-medium">{car.name}</div>
                            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{car.brand}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 capitalize">{car.type}</td>
                      <td className="py-3 px-4">{car.location}</td>
                      <td className="py-3 px-4 font-semibold">₹{car.pricePerDay}</td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex justify-center gap-2">
                          <button onClick={() => handleEditCar(car)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary-light)' }}><Edit size={16} /></button>
                          <button onClick={() => handleDeleteCar(car._id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)' }}><Trash2 size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* ===== Bookings Tab ===== */}
        {activeTab === 'bookings' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h3 className="text-lg font-semibold mb-6">All Bookings ({bookings.length})</h3>
            <div className="glass-card overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--dark-border)' }}>
                    <th className="text-left py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>User</th>
                    <th className="text-left py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>Car</th>
                    <th className="text-left py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>Dates</th>
                    <th className="text-left py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>Amount</th>
                    <th className="text-left py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>Status</th>
                    <th className="text-center py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b._id} style={{ borderBottom: '1px solid var(--dark-border)' }} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-medium">{b.user?.name}</div>
                        <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{b.user?.email}</div>
                      </td>
                      <td className="py-3 px-4">{b.car?.name}</td>
                      <td className="py-3 px-4 text-xs">
                        {format(new Date(b.pickupDate), 'dd MMM')} - {format(new Date(b.returnDate), 'dd MMM yyyy')}
                      </td>
                      <td className="py-3 px-4 font-semibold">₹{b.totalPrice}</td>
                      <td className="py-3 px-4">
                        <span className={`badge ${b.status === 'confirmed' ? 'badge-success' : b.status === 'cancelled' ? 'badge-danger' : b.status === 'completed' ? 'badge-info' : 'badge-warning'}`}>
                          {b.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex justify-center gap-1">
                          {b.status === 'pending' && (
                            <button onClick={() => handleBookingStatus(b._id, 'confirmed')} title="Confirm" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--success)' }}><CheckCircle size={16} /></button>
                          )}
                          {(b.status === 'pending' || b.status === 'confirmed') && (
                            <button onClick={() => handleBookingStatus(b._id, 'cancelled')} title="Cancel" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)' }}><XCircle size={16} /></button>
                          )}
                          {b.status === 'confirmed' && (
                            <button onClick={() => handleBookingStatus(b._id, 'completed')} title="Complete" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--accent)' }}><CheckCircle size={16} /></button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* ===== Users Tab ===== */}
        {activeTab === 'users' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h3 className="text-lg font-semibold mb-6">Registered Users ({allUsers.length})</h3>
            <div className="glass-card overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--dark-border)' }}>
                    <th className="text-left py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>Name</th>
                    <th className="text-left py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>Email</th>
                    <th className="text-left py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>Role</th>
                    <th className="text-left py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>Joined</th>
                    <th className="text-center py-3 px-4 font-medium" style={{ color: 'var(--text-muted)' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {allUsers.map((u) => (
                    <tr key={u._id} style={{ borderBottom: '1px solid var(--dark-border)' }} className="hover:bg-white/5 transition-colors">
                      <td className="py-3 px-4 font-medium">{u.name}</td>
                      <td className="py-3 px-4">{u.email}</td>
                      <td className="py-3 px-4">
                        <span className={`badge ${u.role === 'admin' ? 'badge-info' : 'badge-success'}`}>{u.role}</span>
                      </td>
                      <td className="py-3 px-4 text-xs">{format(new Date(u.createdAt), 'dd MMM yyyy')}</td>
                      <td className="py-3 px-4 text-center">
                        {u.role !== 'admin' && (
                          <button onClick={() => handleDeleteUser(u._id)} title="Delete" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)' }}><Trash2 size={16} /></button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
