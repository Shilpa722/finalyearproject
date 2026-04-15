// ===== User Dashboard Page =====
// Shows booking history and user profile

import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, Car, MapPin, IndianRupee, XCircle, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

const Dashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get('/api/bookings/my');
      setBookings(res.data.data);
    } catch (error) {
      console.error('Failed to fetch bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;

    try {
      await axios.put(`/api/bookings/${bookingId}/cancel`);
      toast.success('Booking cancelled successfully. Refund initiated.');
      fetchBookings();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to cancel');
    }
  };

  const getStatusBadge = (status) => {
    const map = {
      pending: { class: 'badge-warning', icon: <Clock size={12} /> },
      confirmed: { class: 'badge-success', icon: <CheckCircle size={12} /> },
      cancelled: { class: 'badge-danger', icon: <XCircle size={12} /> },
      completed: { class: 'badge-info', icon: <CheckCircle size={12} /> },
    };
    const s = map[status] || map.pending;
    return (
      <span className={`badge ${s.class} flex items-center gap-1`}>
        {s.icon} {status}
      </span>
    );
  };

  return (
    <div className="min-h-screen pt-20" style={{ background: 'var(--dark-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="glass-card p-6 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold gradient-text">My Dashboard</h1>
              <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>Welcome, {user?.name}!</p>
            </div>
            <div className="flex gap-4">
              <div className="text-center px-6 py-3 rounded-xl" style={{ background: 'rgba(99, 102, 241, 0.08)' }}>
                <div className="text-2xl font-bold gradient-text">{bookings.length}</div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Total Bookings</div>
              </div>
              <div className="text-center px-6 py-3 rounded-xl" style={{ background: 'rgba(16, 185, 129, 0.08)' }}>
                <div className="text-2xl font-bold" style={{ color: 'var(--success)' }}>
                  {bookings.filter(b => b.status === 'confirmed').length}
                </div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>Active</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bookings List */}
        <h2 className="text-xl font-bold mb-4">Booking History</h2>

        {loading ? (
          <div className="flex justify-center py-16"><div className="spinner"></div></div>
        ) : bookings.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <Car size={48} className="mx-auto mb-4" style={{ color: 'var(--text-muted)' }} />
            <h3 className="text-xl font-semibold mb-2">No bookings yet</h3>
            <p style={{ color: 'var(--text-muted)' }}>Start by browsing our car collection!</p>
            <a href="/cars" className="btn-primary mt-6 inline-flex no-underline">Browse Cars</a>
          </div>
        ) : (
          <div className="space-y-4">
            {bookings.map((booking, i) => (
              <motion.div
                key={booking._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-5"
              >
                <div className="flex flex-col lg:flex-row gap-5">
                  {/* Car Image */}
                  <div className="lg:w-48 h-32 rounded-xl overflow-hidden flex-shrink-0">
                    <img
                      src={booking.car?.image}
                      alt={booking.car?.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = `https://placehold.co/200x130/1e293b/6366f1?text=Car`;
                      }}
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="text-lg font-bold">{booking.car?.name || 'Car'}</h3>
                        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{booking.car?.brand} · {booking.car?.type}</p>
                      </div>
                      {getStatusBadge(booking.status)}
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                      <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        <Calendar size={14} color="var(--primary-light)" />
                        <span>{format(new Date(booking.pickupDate), 'dd MMM yyyy')}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        <Calendar size={14} color="var(--accent)" />
                        <span>{format(new Date(booking.returnDate), 'dd MMM yyyy')}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        <MapPin size={14} color="var(--warning)" />
                        <span>{booking.pickupLocation}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        <IndianRupee size={14} color="var(--success)" />
                        <span>₹{booking.totalPrice} ({booking.totalDays} days)</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex gap-2 text-xs">
                        <span className={`badge ${booking.paymentStatus === 'paid' ? 'badge-success' : booking.paymentStatus === 'refunded' ? 'badge-warning' : 'badge-danger'}`}>
                          {booking.paymentStatus}
                        </span>
                        <span className="badge badge-info">{booking.paymentMethod}</span>
                      </div>
                      {(booking.status === 'pending' || booking.status === 'confirmed') && (
                        <button
                          onClick={() => handleCancel(booking._id)}
                          className="btn-danger flex items-center gap-1"
                          style={{ padding: '6px 16px', fontSize: '0.8rem' }}
                        >
                          <XCircle size={14} /> Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
