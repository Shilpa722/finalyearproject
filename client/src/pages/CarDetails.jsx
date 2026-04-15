// ===== Car Details & Booking Page =====
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MapPin, Fuel, Users, Star, Gauge, Calendar, CreditCard, CheckCircle, ArrowLeft } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);

  const [formData, setFormData] = useState({
    pickupDate: '',
    returnDate: '',
    pickupLocation: '',
    paymentMethod: 'card',
  });
  const [totalDays, setTotalDays] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [isAvailable, setIsAvailable] = useState(null);

  useEffect(() => {
    fetchCar();
  }, [id]);

  // Calculate price when dates change
  useEffect(() => {
    if (formData.pickupDate && formData.returnDate && car) {
      const pickup = new Date(formData.pickupDate);
      const returnD = new Date(formData.returnDate);
      const days = Math.ceil((returnD - pickup) / (1000 * 60 * 60 * 24));
      if (days > 0) {
        setTotalDays(days);
        setTotalPrice(days * car.pricePerDay);
        checkAvailability();
      } else {
        setTotalDays(0);
        setTotalPrice(0);
        setIsAvailable(null);
      }
    }
  }, [formData.pickupDate, formData.returnDate]);

  const fetchCar = async () => {
    try {
      const res = await axios.get(`/api/cars/${id}`);
      setCar(res.data.data);
    } catch (error) {
      toast.error('Car not found');
      navigate('/cars');
    } finally {
      setLoading(false);
    }
  };

  const checkAvailability = async () => {
    try {
      const res = await axios.get(`/api/cars/${id}/availability`, {
        params: { pickupDate: formData.pickupDate, returnDate: formData.returnDate },
      });
      setIsAvailable(res.data.data.available);
    } catch (error) {
      setIsAvailable(null);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!isAuthenticated) {
      toast.info('Please login to book a car');
      return navigate('/login');
    }

    if (!formData.pickupDate || !formData.returnDate || !formData.pickupLocation) {
      return toast.error('Please fill all booking details');
    }
    if (!isAvailable) {
      return toast.error('Car is not available for selected dates');
    }

    setBooking(true);
    try {
      const res = await axios.post('/api/bookings', {
        car: id,
        ...formData,
      });
      toast.success('🎉 Booking confirmed successfully!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    } finally {
      setBooking(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--dark-bg)' }}>
        <div className="spinner"></div>
      </div>
    );
  }

  if (!car) return null;

  const today = format(new Date(), 'yyyy-MM-dd');

  return (
    <div className="min-h-screen pt-20" style={{ background: 'var(--dark-bg)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/cars')}
          className="flex items-center gap-2 mb-6 text-sm font-medium"
          style={{ color: 'var(--text-secondary)', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <ArrowLeft size={16} /> Back to Cars
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Car Info */}
          <div className="lg:col-span-2">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {/* Image */}
              <div className="glass-card overflow-hidden mb-6">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-64 sm:h-96 object-cover"
                  onError={(e) => {
                    e.target.src = `https://placehold.co/800x400/1e293b/6366f1?text=${encodeURIComponent(car.name)}`;
                  }}
                />
              </div>

              {/* Details */}
              <div className="glass-card p-6">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h1 className="text-3xl font-bold">{car.name}</h1>
                    <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>{car.brand} · {car.year}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-black gradient-text">₹{car.pricePerDay}</div>
                    <span className="text-sm" style={{ color: 'var(--text-muted)' }}>per day</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <Star size={18} fill="var(--warning)" color="var(--warning)" />
                  <span className="font-semibold">{car.rating}</span>
                  <span style={{ color: 'var(--text-muted)' }}>· {car.type.toUpperCase()}</span>
                </div>

                <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>{car.description}</p>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                  {[
                    { icon: <Fuel size={20} />, label: 'Fuel', value: car.fuel },
                    { icon: <Gauge size={20} />, label: 'Transmission', value: car.transmission },
                    { icon: <Users size={20} />, label: 'Seats', value: car.seats },
                    { icon: <MapPin size={20} />, label: 'Location', value: car.location },
                  ].map((spec, i) => (
                    <div key={i} className="p-4 rounded-xl text-center" style={{ background: 'rgba(99, 102, 241, 0.06)', border: '1px solid var(--dark-border)' }}>
                      <div className="mb-2" style={{ color: 'var(--primary-light)' }}>{spec.icon}</div>
                      <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{spec.label}</div>
                      <div className="font-semibold capitalize text-sm">{spec.value}</div>
                    </div>
                  ))}
                </div>

                {/* Features */}
                {car.features?.length > 0 && (
                  <div>
                    <h3 className="font-semibold mb-3">Features</h3>
                    <div className="flex flex-wrap gap-2">
                      {car.features.map((feature, i) => (
                        <span key={i} className="badge badge-info">{feature}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Right - Booking Form */}
          <div>
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
              <div className="glass-card p-6 sticky top-24">
                <h2 className="text-xl font-bold mb-6 gradient-text">Book This Car</h2>

                <form onSubmit={handleBooking} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                      <Calendar size={14} className="inline mr-1" /> Pickup Date
                    </label>
                    <input type="date" name="pickupDate" className="input-field" value={formData.pickupDate} onChange={handleChange} min={today} required />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                      <Calendar size={14} className="inline mr-1" /> Return Date
                    </label>
                    <input type="date" name="returnDate" className="input-field" value={formData.returnDate} onChange={handleChange} min={formData.pickupDate || today} required />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                      <MapPin size={14} className="inline mr-1" /> Pickup Location
                    </label>
                    <input type="text" name="pickupLocation" className="input-field" placeholder="Enter pickup address" value={formData.pickupLocation} onChange={handleChange} required />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                      <CreditCard size={14} className="inline mr-1" /> Payment Method
                    </label>
                    <select name="paymentMethod" className="input-field" value={formData.paymentMethod} onChange={handleChange}>
                      <option value="card">Credit/Debit Card</option>
                      <option value="upi">UPI</option>
                      <option value="cash">Cash</option>
                    </select>
                  </div>

                  {/* Availability Status */}
                  {isAvailable !== null && (
                    <div className={`p-3 rounded-xl text-sm font-medium ${isAvailable ? 'badge-success' : 'badge-danger'}`} style={{ display: 'block', textAlign: 'center' }}>
                      {isAvailable ? '✅ Available for selected dates' : '❌ Not available for selected dates'}
                    </div>
                  )}

                  {/* Price Breakdown */}
                  {totalDays > 0 && (
                    <div className="p-4 rounded-xl" style={{ background: 'rgba(99, 102, 241, 0.08)', border: '1px solid rgba(99, 102, 241, 0.15)' }}>
                      <div className="flex justify-between text-sm mb-2">
                        <span style={{ color: 'var(--text-secondary)' }}>₹{car.pricePerDay} × {totalDays} days</span>
                        <span>₹{totalPrice}</span>
                      </div>
                      <div className="flex justify-between text-sm mb-2">
                        <span style={{ color: 'var(--text-secondary)' }}>Service Fee</span>
                        <span>₹0</span>
                      </div>
                      <div className="border-t pt-2 mt-2 flex justify-between font-bold text-lg" style={{ borderColor: 'var(--dark-border)' }}>
                        <span>Total</span>
                        <span className="gradient-text">₹{totalPrice}</span>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn-primary w-full justify-center"
                    disabled={booking || !isAvailable}
                    style={{ padding: '14px', fontSize: '1rem', opacity: (booking || isAvailable === false) ? 0.6 : 1 }}
                  >
                    {booking ? 'Processing...' : (
                      <><CheckCircle size={18} /> Confirm Booking</>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
