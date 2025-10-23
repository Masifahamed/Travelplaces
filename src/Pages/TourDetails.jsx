// TourDetail.jsx
import React from 'react';
import { useParams } from 'react-router-dom';
import { getTourById } from '../Utils/tour';
import tourdata from '../Utils/tour'

const TourDetail = () => {
  const { id } = useParams();
  const tour = getTourById(id);

  if (!tour) {
    return <div>Tour not found!</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <img src={tour.photo} alt={tour.title} className="w-full h-96 object-cover rounded-lg" />
      <h1 className="text-3xl font-bold mt-6">{tour.title}</h1>
      <p className="text-gray-600 mt-2">{tour.city}, {tour.address}</p>
      <p className="text-2xl font-semibold text-orange-500 mt-4">${tour.price}</p>
      <p className="mt-4 text-gray-700">{tour.desc}</p>
      
      <div className="mt-6">
        <h3 className="text-xl font-semibold">Reviews</h3>
        {tour.reviews.map((review, index) => (
          <div key={index} className="mt-4 p-4 bg-gray-50 rounded">
            <p className="font-semibold">{review.name}</p>
            <p className="text-yellow-500">⭐ {review.rating}</p>
            <p className="text-gray-600">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TourDetail;