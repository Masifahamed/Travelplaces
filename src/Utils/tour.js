// toursData.js (frontend only)
import scenery1 from '../assets/scenery1.png';
import scenery2 from '../assets/scenery2.png';
import scenery3 from '../assets/scenery3.png';
import scenery4 from '../assets/scenery4.png';
import scenery5 from '../assets/scenery5.png';
import scenery6 from '../assets/scenery6.png';
import scenery7 from '../assets/scenery7.png';
import scenery8 from '../assets/scenery8.png';

export const tour = [
  {
    id: '01',
    title: 'London City Tour',
    distance: 300,
    city: 'London',
    price: 1500,
    maxGroupSize: 10,
    address: '123 London Street, UK',
    desc: 'Explore the beautiful landmarks of London with our guided city tour. Visit famous attractions and experience British culture.',
    reviews: [
      {
        name: 'Masif Ahamed',
        rating: 4.0,
        comment: 'Great tour with knowledgeable guides!'
      },
      {
        name: 'Masif',
        rating: 4.4,
        comment: 'Amazing experience, highly recommended!'
      },
      {
        name: 'Praveen',
        rating: 4.7,
        comment: 'Well organized and worth every penny.'
      }
    ],
    avgRating: 4.5,
    photo: scenery1,
    featured: true,
  },
  {
    id: '02',
    title: 'Paris Adventure',
    distance: 400,
    city: 'Paris',
    price: 1200,
    maxGroupSize: 8,
    address: '456 Paris Avenue, France',
    desc: 'Discover the romantic city of Paris with its iconic Eiffel Tower and charming streets.',
    reviews: [
      {
        name: 'Sarah Wilson',
        rating: 4.8,
        comment: 'Absolutely magical experience!'
      },
      {
        name: 'Mike Johnson',
        rating: 4.2,
        comment: 'Good tour but a bit crowded.'
      }
    ],
    avgRating: 4.5,
    photo: scenery2,
    featured: true,
  },
  {
    id: '03',
    title: 'Tokyo Exploration',
    distance: 500,
    city: 'Tokyo',
    price: 2000,
    maxGroupSize: 12,
    address: '789 Tokyo Road, Japan',
    desc: 'Immerse yourself in Japanese culture and technology in the vibrant city of Tokyo.',
    reviews: [
      {
        name: 'Anna Lee',
        rating: 4.9,
        comment: 'Best tour ever! The guides were fantastic.'
      },
      {
        name: 'David Kim',
        rating: 4.6,
        comment: 'Loved every moment of this tour.'
      }
    ],
    avgRating: 4.75,
    photo: scenery3,
    featured: true,
  },
  {
    id: '04',
    title: 'New York City Lights',
    distance: 250,
    city: 'New York',
    price: 1800,
    maxGroupSize: 15,
    address: '321 Broadway, New York, USA',
    desc: 'Experience the city that never sleeps with our comprehensive NYC tour package.',
    reviews: [
      {
        name: 'Emily Chen',
        rating: 4.3,
        comment: 'Great views and excellent organization.'
      },
      {
        name: 'Robert Brown',
        rating: 4.7,
        comment: 'Unforgettable experience in the big apple.'
      }
    ],
    avgRating: 4.5,
    photo: scenery4,
    featured: true,
  },
  {
    id: '05',
    title: 'Bali Paradise',
    distance: 600,
    city: 'Bali',
    price: 900,
    maxGroupSize: 6,
    address: '159 Beach Road, Bali, Indonesia',
    desc: 'Relax and unwind in the tropical paradise of Bali with beautiful beaches and culture.',
    reviews: [
      {
        name: 'Lisa Wang',
        rating: 4.8,
        comment: 'Perfect getaway with amazing scenery.'
      },
      {
        name: 'Kevin Patel',
        rating: 4.4,
        comment: 'Very relaxing and well-planned tour.'
      }
    ],
    avgRating: 4.6,
    photo: scenery5,
    featured: true,
  },
  {
    id: '06',
    title: 'Swiss Alps Adventure',
    distance: 350,
    city: 'Zurich',
    price: 2200,
    maxGroupSize: 8,
    address: '753 Mountain View, Switzerland',
    desc: 'Experience the breathtaking beauty of the Swiss Alps with adventure activities.',
    reviews: [
      {
        name: 'Maria Garcia',
        rating: 4.9,
        comment: 'Absolutely stunning views and great hiking!'
      },
      {
        name: 'James Wilson',
        rating: 4.5,
        comment: 'Adventure of a lifetime, highly recommend.'
      }
    ],
    avgRating: 4.7,
    photo: scenery6,
    featured: true,
  },
  {
    id: '07',
    title: 'Dubai Luxury',
    distance: 450,
    city: 'Dubai',
    price: 2500,
    maxGroupSize: 10,
    address: '852 Sheikh Road, Dubai, UAE',
    desc: 'Experience luxury and modern architecture in the magnificent city of Dubai.',
    reviews: [
      {
        name: 'Ahmed Hassan',
        rating: 4.6,
        comment: 'Luxurious experience with top-notch service.'
      },
      {
        name: 'Sophie Martin',
        rating: 4.8,
        comment: 'Beyond expectations, truly amazing!'
      }
    ],
    avgRating: 4.7,
    photo: scenery7,
    featured: false,
  },
  {
    id: '08',
    title: 'Sydney Coastal',
    distance: 550,
    city: 'Sydney',
    price: 1700,
    maxGroupSize: 12,
    address: '147 Harbor View, Sydney, Australia',
    desc: 'Explore the beautiful coastal city of Sydney with its famous opera house and beaches.',
    reviews: [
      {
        name: 'Tom Anderson',
        rating: 4.4,
        comment: 'Great coastal views and friendly guides.'
      },
      {
        name: 'Olivia Taylor',
        rating: 4.7,
        comment: 'Loved the beach visits and city tour.'
      }
    ],
    avgRating: 4.55,
    photo: scenery8,
    featured: false,
  }
];

// Helper functions to work with the data
export const getFeaturedTours = () => {
  return tour.filter(tour => tour.featured);
};

export const getTourById = (id) => {
  return tour.find(tour => tour.id === id);
};

export const getToursByCity = (city) => {
  return tour.filter(tour => tour.city.toLowerCase().includes(city.toLowerCase()));
};

export const getToursByPriceRange = (minPrice, maxPrice) => {
  return tour.filter(tour => tour.price >= minPrice && tour.price <= maxPrice);
};

export default tour;