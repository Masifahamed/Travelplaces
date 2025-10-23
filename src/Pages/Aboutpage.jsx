import React from 'react'
import Footer from '../Components/Footer'
import { videosection } from '../Utils/constant'
import { NavLink } from 'react-router'
const Aboutpage = () => {

  const list=['Your guide to the path less traveled. Adventure is calling',
    'Turning wanderlust into wild, unforgettable experiences.',
    'For those who believe the best views come after the hardest climbs',
"Life begins at the end of your comfort zone. Let's go there"]
const authenticity=['Live Like a Local','Unlock hidden gems and genuine cultural encounters.']
const localimpact=['Empower Communities','Your journey directly supports local people and businesses.']
const sustainability=['Protect Our Planet','Committed to eco-conscious travel that preserves beauty.']
const excellence=['Uncompromising Quality','Meticulous planning for a seamless, exceptional experience']
  return (
    <>
    <section className="relative py-16 bg-gradient-to-br from-white to-orange-50 overflow-hidden">
  {/* Background decorative elements */}
  <div className="absolute top-10 right-10 w-20 h-20 bg-orange-200 rounded-full opacity-30"></div>
  <div className="absolute bottom-20 left-10 w-16 h-16 bg-orange-300 rounded-full opacity-40"></div>
  
  <div className="container mx-auto px-4 relative z-10">
    {/* Header Section */}
    <div className="flex justify-center mb-12">
      <div className="relative">
        <h2 className="bg-gradient-to-r from-orange-500 to-orange-600 text-white text-center font-bold rounded-full px-8 py-3 text-lg shadow-lg transform hover:scale-105 transition-transform duration-300">
          About Us
        </h2>
        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-orange-400 rounded-full"></div>
      </div>
    </div>

    {/* Main Heading */}
    <div className="max-w-4xl mx-auto mb-16">
      <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 leading-tight">
        We Believe Travel Has The Power To 
        <span className="text-orange-500 block mt-2">Change You</span>
      </h1>
      <div className="flex justify-center mt-6">
        <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full"></div>
      </div>
    </div>

    {/* Content Section */}
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-12  items-start">
        {/* Main Text */}
        <div className="flex-1">
          <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-orange-500 hover:shadow-xl transition-shadow duration-300">
            <p className="text-lg text-gray-700 leading-relaxed">
              <span className="text-orange-500 text-3xl font-bold block mb-2">Our</span>
              story began with two best friends and a shared vision in a modest 4x4 room. What started as a humble startup has grown into a mission: to make global exploration accessible to everyone. We believe that witnessing the world's beauty isn't just a dream—it's a right.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed mt-6">
              Now, it's time to turn that dream into your reality. Our greatest inspiration comes from the joy we see on our customers' faces—their happiness is our purpose, and serving them is our passion.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed mt-6">
              We are committed to bringing this service to every person in the world who longs to experience the awe of our planet. Wherever you are, whatever you dream—we are here to journey with you.
            </p>
          </div>
        </div>

        {/* Sidebar with Timeline */}
        <div className="lg:w-96">
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-8 text-white shadow-lg">
            <div className="flex items-center mb-6">
              <div className="w-3 h-3 bg-white rounded-full mr-3"></div>
              <h3 className="text-2xl font-bold">Our Journey</h3>
            </div>
            
            <div className="space-y-6">
              <div className="relative pl-8 border-l-2 border-white">
                <div className="absolute -left-2 top-0 w-4 h-4 bg-white rounded-full border-4 border-orange-500"></div>
                <h4 className="text-xl font-bold mb-2">Founded in 2025</h4>
                <p className="text-orange-100 leading-relaxed">
                  "We begin a new journey: to open the world's beauty to every traveler. To not just see, but to feel. To not just visit, but to connect. This is where you find real happiness, breathed in with every new experience."
                </p>
              </div>
              
              <div className="relative pl-8 border-l-2 border-white opacity-70">
                <div className="absolute -left-2 top-0 w-4 h-4 bg-white rounded-full border-4 border-orange-500"></div>
                <h4 className="text-xl font-bold mb-2">Today</h4>
                <p className="text-orange-100 leading-relaxed">
                  Serving thousands of travelers worldwide with unforgettable experiences and personalized journeys.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Stats Section */}
    <div className="max-w-4xl mx-auto mt-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-500">50K+</div>
          <div className="text-gray-600 mt-2">Happy Travelers</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-500">100+</div>
          <div className="text-gray-600 mt-2">Destinations</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-orange-500">98%</div>
          <div className="text-gray-600 mt-2">Satisfaction Rate</div>
        </div>
      </div>
    </div>
  </div>
</section>


<section className='py-16 bg-gradient-to-b from-white to-gray-50'>
  <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
    {/* Header Section */}
    <div className='text-center mb-12'>
      <div className='inline-flex'>
        <span className='bg-gradient-to-r from-orange-500 to-orange-600 text-white font-inria italic rounded-full px-6 py-3 text-lg font-medium shadow-lg transform hover:scale-105 transition-transform duration-300'>
          Our Humble Beginning
        </span>
      </div>
      <p className='text-gray-600 mt-4 max-w-2xl mx-auto text-lg'>
        Discover the journey that shaped our passion for authentic travel experiences
      </p>
    </div>

    {/* Media Grid */}
    <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto'>
      {/* Left Column */}
      <div className='space-y-6'>
        <div className='relative group overflow-hidden rounded-2xl shadow-2xl transform hover:scale-[1.02] transition-all duration-500'>
          <img 
            src={videosection.travelerimg} 
            alt="Adventurous travelers exploring" 
            className='w-full h-64 sm:h-72 md:h-80 object-cover transform group-hover:scale-110 transition-transform duration-700'
          />
          <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
        </div>
        <div className='relative group overflow-hidden rounded-2xl shadow-2xl'>
          <video 
            src={videosection.mountainvideo} 
            alt="Majestic mountain journey" 
            className='w-full h-64 sm:h-72 md:h-80 object-cover'
            autoPlay 
            loop 
            muted
          />
          <div className='absolute bottom-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm'>
            🎥 Watch Preview
          </div>
        </div>
      </div>

      {/* Right Column - Featured Video */}
      <div className='relative group '>
        <div className='relative overflow-hidden rounded-2xl shadow-2xl transform hover:scale-[1.01] transition-all duration-500'>
          <video 
            src={videosection.video} 
            className='w-full h-165 object-cover'
            muted 
            autoPlay 
            loop
          />
          <div className='absolute inset-0 bg-gradient-to-t from-black/30 to-transparent' />
          <div className='absolute bottom-6 left-6 text-white'>
            <h3 className='text-xl font-bold mb-2'>Our Story</h3>
            <p className='text-gray-200'>Experience the journey that defines us</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section className='py-16 bg-white'>
  <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
    {/* Header */}
    <div className='text-center mb-16'>
      <div className='inline-flex'>
        <span className='bg-gradient-to-r from-orange-500 to-orange-600 text-white font-inria italic rounded-full px-6 py-3 text-lg font-medium shadow-lg'>
          This is what We stand for
        </span>
      </div>
      <p className='text-gray-600 mt-4 max-w-3xl mx-auto text-lg'>
        Our core values guide every experience we create
      </p>
    </div>

    {/* Values Grid */}
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto'>
      {[
        { icon: "ri-compass-3-line", title: authenticity[0], desc: authenticity[1], color: "text-blue-600" },
        { icon: "ri-service-line", title: localimpact[0], desc: localimpact[1], color: "text-green-600" },
        { icon: "ri-earth-fill", title: sustainability[0], desc: sustainability[1], color: "text-emerald-600" },
        { icon: "ri-star-fill", title: excellence[0], desc: excellence[1], color: "text-amber-600" }
      ].map((value, index) => (
        <div 
          key={index}
          className='group bg-gradient-to-br from-white to-gray-50 border border-gray-200 rounded-2xl p-6 hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:border-orange-300'
        >
          <div className={`${value.color} text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300`}>
            <i className={value.icon}></i>
          </div>
          <h5 className='font-bold text-xl mb-3 text-gray-800 group-hover:text-gray-900'>{value.title}</h5>
          <p className='text-gray-600 leading-relaxed group-hover:text-gray-700'>{value.desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>

<section className='py-16 bg-gradient-to-b from-gray-50 to-white'>
  <div className='container mx-auto px-4 sm:px-6 lg:px-8'>
    {/* Header */}
    <div className='text-center mb-16'>
      <div className='inline-flex'>
        <span className='bg-gradient-to-r from-orange-500 to-orange-600 text-white font-inria italic rounded-full px-6 py-3 text-lg font-medium shadow-lg'>
          The Passionate People behind your trip
        </span>
      </div>
      <p className='text-gray-600 mt-4 max-w-2xl mx-auto text-lg'>
        Meet the dedicated team making your travel dreams come true
      </p>
    </div>

    {/* Team Grid */}
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
      {[
        { img: videosection.men1, name: "Salim", role: "SE Asia Expert", quote: "My happy place is a street food stall in Bangkok", specialty: "Cultural Experiences" },
        { img: videosection.men2, name: "Ben", role: "Adventure Curator", quote: "Climbed 5 volcanoes and counting!", specialty: "Extreme Adventures" },
        { img: videosection.men3, name: "Mark", role: "Customer Happiness", quote: "I believe every detail matters", specialty: "Personalized Service" }
      ].map((member, index) => (
        <div 
          key={index}
          className='group bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 overflow-hidden'
        >
          {/* Image Container */}
          <div className='relative overflow-hidden h-80'>
            <img 
              src={member.img} 
              alt={member.name}
              className='w-full h-full object-fill transform group-hover:scale-110 transition-transform duration-700'
            />
            <div className='absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
            <div className='absolute bottom-4 left-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium'>
              {member.specialty}
            </div>
          </div>
          
          {/* Content */}
          <div className='p-6 text-center'>
            <h4 className='font-bold text-xl text-gray-800 mb-1'>{member.name}</h4>
            <p className='text-orange-600 font-medium mb-3'>{member.role}</p>
            <p className='text-gray-600 italic leading-relaxed'>"{member.quote}"</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
    <Footer/>
    </>
  )
}

export default Aboutpage