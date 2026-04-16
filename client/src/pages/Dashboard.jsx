import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, Car, MapPin, IndianRupee, XCircle, Clock, CheckCircle, CarFront } from 'lucide-react';
import { toast } from 'react-toastify';
import axios from 'axios';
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
      pending: { class: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: <Clock size={12} /> },
      confirmed: { class: 'bg-emerald-100 text-emerald-800 border-emerald-200', icon: <CheckCircle size={12} /> },
      cancelled: { class: 'bg-red-100 text-red-800 border-red-200', icon: <XCircle size={12} /> },
      completed: { class: 'bg-blue-100 text-blue-800 border-blue-200', icon: <CheckCircle size={12} /> },
    };
    const s = map[status] || map.pending;
    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${s.class}`}>
        {s.icon} {status}
      </span>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-20">
      <div className="page-container">
        
        {/* Header Section */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 sm:p-10 mb-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 transform transition-all hover:shadow-md">
          <div className="max-w-xl">
            <h1 className="text-4xl font-black text-gray-900 tracking-tight">Customer Dashboard</h1>
            <p className="mt-2 text-gray-500 font-bold uppercase tracking-widest text-xs">Welcome back, {user?.name}</p>
            <p className="mt-4 text-gray-400 text-sm leading-relaxed">Manage your upcoming trips, view past rental history, and access transaction receipts all in one place.</p>
          </div>
          
          <div className="flex gap-6 w-full lg:w-auto">
            <div className="bg-gray-50 border border-gray-100 rounded-3xl p-6 flex-1 lg:min-w-[140px] text-center shadow-sm">
              <div className="text-4xl font-black text-gray-900">{bookings.length}</div>
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2">Total Trips</div>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-6 flex-1 lg:min-w-[140px] text-center shadow-sm">
              <div className="text-4xl font-black text-emerald-600">
                {bookings.filter(b => b.status === 'confirmed').length}
              </div>
              <div className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mt-2">Confirmed</div>
            </div>
          </div>
        </div>

        {/* Bookings List */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-3">
            <CarFront size={28} className="text-emerald-500" />
            Booking History
          </h2>
          <div className="h-px flex-1 bg-gray-100 mx-6 hidden sm:block"></div>
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Sort: Newest First</span>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-32">
            <div className="w-12 h-12 border-4 border-gray-100 border-t-black rounded-full animate-spin mb-4"></div>
            <p className="text-gray-400 font-black uppercase tracking-widest text-[10px]">Syncing records...</p>
          </div>
        ) : bookings.length === 0 ? (
          <div className="bg-white rounded-3xl border border-gray-100 p-20 text-center shadow-sm">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-8 text-gray-300">
              <Car size={40} />
            </div>
            <h3 className="text-3xl font-black text-gray-900 mb-3 tracking-tight">No adventures logged yet</h3>
            <p className="text-gray-500 mb-10 max-w-sm mx-auto font-medium">Your travel maps are empty. Ready to book your first high-performance rental?</p>
            <a href="/cars" className="bg-black text-white px-10 py-4 rounded-full font-black uppercase tracking-widest text-xs hover:bg-gray-800 transition-all shadow-xl no-underline inline-flex items-center gap-3">
              Explore Available Fleet <CheckCircle size={18} />
            </a>
          </div>
        ) : (
          <div className="grid gap-8">
            {bookings.map((booking) => (
              <div key={booking._id} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-all group overflow-hidden relative">
                <div className="flex flex-col lg:flex-row gap-10">
                  {/* Car Image Area */}
                  <div className="lg:w-80 h-48 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0 flex items-center justify-center p-6 border border-gray-100 transition-transform group-hover:scale-[1.02]">
                    <img
                      src={booking.car?.image}
                      alt={booking.car?.name}
                      className="w-full h-full object-contain"
                      onError={(e) => {
                        e.target.src = `https://placehold.co/400x250/f3f4f6/111827?text=${encodeURIComponent(booking.car?.name || 'Car')}`;
                      }}
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col">
                    <div className="mb-8">
                      <div className="flex flex-wrap items-start justify-between gap-6 mb-6">
                        <div>
                          <h3 className="text-3xl font-black text-gray-900 tracking-tight group-hover:text-emerald-600 transition-colors uppercase">{booking.car?.name || 'Inventory Item Removed'}</h3>
                          <div className="flex items-center gap-2 mt-2">
                             <span className="text-xs font-black text-gray-400 uppercase tracking-widest">{booking.car?.brand}</span>
                             <span className="w-1 h-1 bg-gray-200 rounded-full"></span>
                             <span className="text-xs font-black text-emerald-500 uppercase tracking-widest">{booking.car?.type}</span>
                          </div>
                        </div>
                        <div className="shadow-sm">{getStatusBadge(booking.status)}</div>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 gap-6">
                        <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-50">
                          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Pickup Date</span>
                          <div className="flex items-center gap-2 text-sm font-black text-gray-900">
                             {format(new Date(booking.pickupDate), 'dd MMM yyyy')}
                          </div>
                        </div>
                        <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-50">
                          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Return Date</span>
                          <div className="flex items-center gap-2 text-sm font-black text-gray-900">
                             {format(new Date(booking.returnDate), 'dd MMM yyyy')}
                          </div>
                        </div>
                        <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-50">
                          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Base</span>
                          <div className="flex items-center gap-2 text-sm font-black text-gray-900">
                            <span className="truncate">{booking.pickupLocation}</span>
                          </div>
                        </div>
                        <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100">
                          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Invoice Amount</span>
                          <div className="flex items-center gap-1 text-lg font-black text-gray-900">
                            <IndianRupee size={16} />
                            <span>{booking.totalPrice}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions Area */}
                    <div className="mt-auto pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                      <div className="flex gap-8">
                        <div className="flex flex-col">
                          <span className="text-[10px] uppercase font-black text-gray-400 tracking-widest mb-1">Payment Status</span>
                          <span className={`text-xs font-black uppercase tracking-widest px-3 py-1 rounded-lg border ${
                            booking.paymentStatus === 'paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 
                            booking.paymentStatus === 'refunded' ? 'bg-yellow-50 text-yellow-700 border-yellow-100' : 
                            'bg-red-50 text-red-700 border-red-100'
                          }`}>
                            {booking.paymentStatus}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[10px] uppercase font-black text-gray-400 tracking-widest mb-1">Method</span>
                          <span className="text-xs font-black text-gray-900 uppercase tracking-widest">{booking.paymentMethod}</span>
                        </div>
                      </div>
                      
                      {(booking.status === 'pending' || booking.status === 'confirmed') && (
                        <button
                          onClick={() => handleCancel(booking._id)}
                          className="flex items-center gap-2 px-6 py-3 bg-red-50 text-red-600 border border-red-100 rounded-full hover:bg-red-600 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest shadow-sm hover:shadow-md"
                        >
                          <XCircle size={16} /> Terminate Booking
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
