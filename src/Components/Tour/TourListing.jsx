// ToursList.jsx
import React from 'react';
import { tour, getFeaturedTours } from '../../Utils/tour';

const ToursList = () => {
  const featuredTours = getFeaturedTours();

  return (
    <div className="grid grid-cols-1 ms-10 me-10 md:grid-cols-2 lg:grid-cols-3 gap-6 m-[20px]">
      {featuredTours.map(tour => (
        <div key={tour.id} className="bg-white rounded-lg shadow-md overflow-hidden">
          <img src={tour.photo} alt={tour.title} className="w-full h-48 object-cover" />
          <div className="p-4">
            <h3 className="text-xl font-bold text-gray-800">{tour.title}</h3>
            <p className="text-gray-600 mt-2">{tour.city}</p>
            <p className="text-lg font-semibold text-orange-500 mt-2">₹{tour.price}</p>
            <div className="flex items-center mt-2">
              <span className="text-yellow-500">⭐ {tour.avgRating}</span>
              <span className="text-gray-500 ml-2">({tour.reviews.length} reviews)</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ToursList;