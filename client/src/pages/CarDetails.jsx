import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MapPin, Fuel, Users, Star, Gauge, Calendar, CreditCard, CheckCircle, ArrowLeft } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';
import { format } from 'date-fns';

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);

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
      toast.success('Booking confirmed successfully!');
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
      <div className="min-h-screen bg-gray-50 flex items-center justify-center pt-24 pb-12">
        <div className="w-10 h-10 border-4 border-gray-200 border-t-black rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!car) return null;

  const today = format(new Date(), 'yyyy-MM-dd');

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate('/cars')}
          className="flex items-center gap-2 mb-8 text-sm font-bold text-gray-500 hover:text-black transition-colors"
        >
          <ArrowLeft size={16} /> Back to Vehicles
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left - Car Info */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Image Box */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-200 flex items-center justify-center p-8 bg-gray-100/50">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-64 sm:h-96 object-contain"
                onError={(e) => {
                  e.target.src = `https://placehold.co/800x400/f3f4f6/111827?text=${encodeURIComponent(car.name)}`;
                }}
              />
            </div>

            {/* Details Box */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
              <div className="flex flex-wrap items-start justify-between gap-6 mb-6">
                <div>
                  <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">{car.name}</h1>
                  <p className="text-xl font-medium text-gray-500 mt-1">{car.brand} <span className="mx-2">•</span> {car.year}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black text-gray-900">₹{car.pricePerDay}</div>
                  <span className="text-sm font-semibold text-gray-500 uppercase tracking-wider">per day</span>
                </div>
              </div>

              <div className="flex items-center gap-3 mb-6 bg-gray-50 w-fit px-3 py-1.5 rounded-lg border border-gray-100">
                <Star size={18} fill="#f59e0b" color="#f59e0b" />
                <span className="font-bold text-gray-900">{car.rating}</span>
                <span className="text-gray-400">|</span>
                <span className="font-bold text-gray-600 tracking-wide uppercase text-sm">{car.type}</span>
              </div>

              <p className="mb-10 text-gray-600 leading-relaxed text-lg">{car.description}</p>

              {/* Specs Grid */}
              <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight">Specifications</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                {[
                  { icon: <Fuel size={24} />, label: 'Fuel', value: car.fuel },
                  { icon: <Gauge size={24} />, label: 'Transmission', value: car.transmission },
                  { icon: <Users size={24} />, label: 'Seats', value: car.seats },
                  { icon: <MapPin size={24} />, label: 'Location', value: car.location },
                ].map((spec, i) => (
                  <div key={i} className="bg-gray-50 p-5 rounded-2xl border border-gray-200">
                    <div className="mb-3 text-gray-400">{spec.icon}</div>
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">{spec.label}</div>
                    <div className="font-black text-gray-900 capitalize text-lg hover:text-clip overflow-hidden truncate">{spec.value}</div>
                  </div>
                ))}
              </div>

              {/* Features */}
              {car.features?.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4 tracking-tight">Features</h3>
                  <div className="flex flex-wrap gap-2">
                    {car.features.map((feature, i) => (
                      <span key={i} className="bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg text-sm font-bold tracking-wide border border-emerald-100">
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right - Booking Form */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-200 sticky top-24">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 tracking-tight">Reserve Vehicle</h2>

              <form onSubmit={handleBooking} className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                    <Calendar size={14} className="inline mr-1 text-gray-400" /> Pickup Date
                  </label>
                  <input type="date" name="pickupDate" className="input-field" value={formData.pickupDate} onChange={handleChange} min={today} required />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                    <Calendar size={14} className="inline mr-1 text-gray-400" /> Return Date
                  </label>
                  <input type="date" name="returnDate" className="input-field" value={formData.returnDate} onChange={handleChange} min={formData.pickupDate || today} required />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                    <MapPin size={14} className="inline mr-1 text-gray-400" /> Pickup Location
                  </label>
                  <input type="text" name="pickupLocation" className="input-field" placeholder="Enter pickup address" value={formData.pickupLocation} onChange={handleChange} required />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">
                    <CreditCard size={14} className="inline mr-1 text-gray-400" /> Payment Method
                  </label>
                  <select name="paymentMethod" className="input-field" value={formData.paymentMethod} onChange={handleChange} style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundPosition: 'right 1rem center', backgroundRepeat: 'no-repeat' }}>
                    <option value="card">Credit/Debit Card</option>
                    <option value="upi">UPI</option>
                    <option value="cash">Pay at Pickup</option>
                  </select>
                </div>

                {/* Availability Status */}
                {isAvailable !== null && (
                  <div className={`p-4 rounded-xl text-sm font-bold text-center border ${isAvailable ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                    {isAvailable ? '✓ Vehicle Available' : '✕ Not Available for these dates'}
                  </div>
                )}

                {/* Price Breakdown */}
                {totalDays > 0 && (
                  <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 mt-2">
                    <div className="flex justify-between text-sm mb-3">
                      <span className="text-gray-500 font-medium whitespace-nowrap">₹{car.pricePerDay} × {totalDays} days</span>
                      <span className="font-bold text-gray-900 truncate pl-4">₹{totalPrice}</span>
                    </div>
                    <div className="flex justify-between text-sm mb-4">
                      <span className="text-gray-500 font-medium">Platform Fee</span>
                      <span className="font-bold text-emerald-600">Free</span>
                    </div>
                    <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                      <span className="font-bold text-gray-900 tracking-tight">Total</span>
                      <span className="text-2xl font-black text-gray-900">₹{totalPrice}</span>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-black text-white flex justify-center items-center py-4 rounded-xl shadow-md text-base font-bold hover:bg-gray-800 transition-all mt-4"
                  disabled={booking || !isAvailable}
                  style={{ opacity: (booking || isAvailable === false) ? 0.5 : 1 }}
                >
                  {booking ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <span className="flex items-center gap-2">Confirm Booking</span>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CarDetails;
