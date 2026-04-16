import { Link } from 'react-router-dom';
import { MapPin, Fuel, Users, Star, Gauge } from 'lucide-react';

const CarCard = ({ car }) => {
  return (
    <div className="clean-card transition-all duration-300 hover:shadow-hover hover:-translate-y-1 bg-white flex flex-col h-full group">
      {/* Car Image Area */}
      <div className="relative h-56 overflow-hidden bg-gray-100 p-4 flex items-center justify-center">
        <img
          src={car.image || '/images/default-car.png'}
          alt={car.name}
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.target.src = `https://placehold.co/600x300/f3f4f6/111827?text=${encodeURIComponent(car.name)}`;
          }}
        />
        {/* Type Badge */}
        <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-full text-xs font-bold uppercase shadow-sm border border-gray-100 text-gray-800">
          {car.type}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col flex-grow border-t border-gray-100">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-extrabold text-gray-900 tracking-tight line-clamp-1">{car.name}</h3>
          <div className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-md text-sm border border-gray-100 shadow-sm">
            <Star size={14} fill="#f59e0b" color="#f59e0b" />
            <span className="font-bold text-gray-800">{car.rating}</span>
          </div>
        </div>
        
        <p className="text-sm text-gray-500 mb-6 font-semibold uppercase tracking-wider">{car.brand} • {car.year}</p>

        {/* Specs Grid */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50/50 p-2 rounded-lg">
            <Fuel size={14} className="text-gray-400" />
            <span className="capitalize font-medium">{car.fuel}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50/50 p-2 rounded-lg">
            <Gauge size={14} className="text-gray-400" />
            <span className="capitalize font-medium">{car.transmission}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50/50 p-2 rounded-lg">
            <Users size={14} className="text-gray-400" />
            <span className="font-medium">{car.seats} Seats</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50/50 p-2 rounded-lg">
            <MapPin size={14} className="text-gray-400" />
            <span className="truncate font-medium">{car.location}</span>
          </div>
        </div>

        {/* Footer Area */}
        <div className="mt-auto pt-6 border-t border-gray-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-gray-400 tracking-widest block mb-1">Price / Day</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-gray-900">₹{car.pricePerDay}</span>
            </div>
          </div>
          
          <Link
            to={`/cars/${car._id}`}
            className="btn-primary no-underline text-sm px-6 py-3 rounded-xl shadow-sm hover:shadow-md"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
