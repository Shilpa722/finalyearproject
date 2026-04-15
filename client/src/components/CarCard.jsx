// ===== Car Card Component =====
// Displays a single car in a visually attractive card format

import { Link } from 'react-router-dom';
import { MapPin, Fuel, Users, Star, Gauge } from 'lucide-react';

const CarCard = ({ car }) => {
  return (
    <div
      className="glass-card overflow-hidden transition-all duration-300 hover:scale-[1.02]"
      style={{ animation: 'pulse-glow 4s ease-in-out infinite' }}
    >
      {/* Car Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={car.image || '/images/default-car.png'}
          alt={car.name}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          onError={(e) => {
            e.target.src = `https://placehold.co/600x300/1e293b/6366f1?text=${encodeURIComponent(car.name)}`;
          }}
        />
        {/* Price Badge */}
        <div
          className="absolute top-3 right-3 px-3 py-1.5 rounded-full text-sm font-bold"
          style={{ background: 'var(--gradient-primary)', color: 'white' }}
        >
          ₹{car.pricePerDay}/day
        </div>
        {/* Type Badge */}
        <div
          className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold uppercase"
          style={{ background: 'rgba(15, 23, 42, 0.8)', color: 'var(--accent)', border: '1px solid var(--accent)' }}
        >
          {car.type}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{car.name}</h3>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{car.brand} · {car.year}</p>
          </div>
          <div className="flex items-center gap-1">
            <Star size={14} fill="var(--warning)" color="var(--warning)" />
            <span className="text-sm font-semibold">{car.rating}</span>
          </div>
        </div>

        {/* Car Specs */}
        <div className="flex flex-wrap items-center gap-3 my-4">
          <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <Fuel size={13} color="var(--accent)" />
            <span className="capitalize">{car.fuel}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <Gauge size={13} color="var(--primary-light)" />
            <span className="capitalize">{car.transmission}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <Users size={13} color="var(--success)" />
            <span>{car.seats} Seats</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            <MapPin size={13} color="var(--warning)" />
            <span>{car.location}</span>
          </div>
        </div>

        {/* Book Button */}
        <Link
          to={`/cars/${car._id}`}
          className="btn-primary w-full justify-center no-underline"
          style={{ padding: '10px', fontSize: '0.9rem' }}
        >
          View Details & Book
        </Link>
      </div>
    </div>
  );
};

export default CarCard;
