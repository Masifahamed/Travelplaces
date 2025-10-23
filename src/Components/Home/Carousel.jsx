import React, { useState, useEffect } from "react";


// Array of review objects
const reviews = [
  {
    name: "Alice Johnson",
    photo: "https://randomuser.me/api/portraits/women/68.jpg",
    review: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Delectus aut iure dolores. Illum dolores possimus ex aperiam id magnam fugiat quo eius perspiciatis corporis necessitatibus voluptates, nesciunt deleniti maiores eaque!",
  },
  {
    name: "Bob Smith",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    review: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Delectus aut iure dolores. Illum dolores possimus ex aperiam id magnam fugiat quo eius perspiciatis corporis necessitatibus voluptates, nesciunt deleniti maiores eaque!",
  },
  {
    name: "Carol White",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    review: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Delectus aut iure dolores. Illum dolores possimus ex aperiam id magnam fugiat quo eius perspiciatis corporis necessitatibus voluptates, nesciunt deleniti maiores eaque!.",
  },
  {
    name: "David Brown",
    photo: "https://randomuser.me/api/portraits/men/21.jpg",
    review: "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Delectus aut iure dolores. Illum dolores possimus ex aperiam id magnam fugiat quo eius perspiciatis corporis necessitatibus voluptates, nesciunt deleniti maiores eaque!",
  },
];

const ReviewCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto-slide effect
  useEffect(() => {
    if (isHovered) return; // Pause on hover
    const timer = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === reviews.length - 1 ? 0 : prev + 1
      );
    }, 3000); // every 5 seconds
    return () => clearInterval(timer);
  }, [isHovered]);

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? reviews.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === reviews.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div
      className="relative  w-full max-w-3xl mx-auto mt-3 mb-3 p-6 bg-transparent"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Review Text */}
      <div className="text-center mb-6">
        <p className="text-gray-700 text-lg italic">"{reviews[currentIndex].review}"</p>
        <h3 className="mt-4 font-semibold text-gray-900">{reviews[currentIndex].name}</h3>
      </div>

      {/* Customer Photo */}
      <div className="flex justify-center mb-6">
        <img
          src={reviews[currentIndex].photo}
          alt={reviews[currentIndex].name}
          className="w-24 h-24 rounded-full object-cover border-2 border-orange-400"
        />
      </div>
    

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-3  -translate-y-1/2 bg-white cursor-pointer hover:bg-orange-400 hover:text-white text-2xl pb-2 px-3 py-1  rounded-full shadow-md"
      >
        &#8592;
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-3 -translate-y-1/2  bg-white cursor-pointer hover:bg-orange-400 hover:text-white text-2xl pb-2 p-2 px-3 py-1 rounded-full shadow-md"
      >
        &#8594;
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2  -translate-x-1/2 flex gap-2">
        {reviews.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all cursor-pointer duration-100 ${
              currentIndex === index
                ? "bg-orange-500 scale-125"
                : "bg-gray-300"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default ReviewCarousel;
