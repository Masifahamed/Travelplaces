import React, { useState } from 'react';
import { videosection } from '../Utils/constant';
import Footer from '../Components/Footer';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    destination: '',
    travelDate: '',
    travelers: '',
    message: ''
  });

  // Add this function to your component
const scrollToForm = () => {
  const formElement = document.getElementById('contact-form');
  if (formElement) {
    formElement.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  }
};
  // SVG Icons
  const LocationIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );

  const ClockIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );

  const SupportIcon = () => (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );

  const ExpertIcon = () => (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );

  const ShieldIcon = () => (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );

  const StarIcon = () => (
    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
    </svg>
  );


  const [activeFaq, setActiveFaq] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you within 24 hours.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      interest: '',
      destination: '',
      travelDate: '',
      travelers: '',
      message: ''
    });
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const contactMethods = [
    {
      icon:'📞',
      title: "Speak Directly with Our Experts through any language",
      description: "Prefer a conversation? Call or message us for immediate assistance and personalized travel advice.",
      details: ["+91 843 855 7945", "+91 843 855 7945(WhatsApp)"],
      availability: "Monday - Friday, 9:00 AM - 6:00 PM EST"
    },
    {
      icon: "✉️",
      title: "Send Us Your Detailed Inquiry",
      description: "For comprehensive itinerary requests or detailed questions, email us and we'll respond within 24 hours.",
      details: ["masif@travelworld.com", "bookings@travelworld.com"],
      availability: "Response within 24 hours"
    },
    {
      icon:<i className="ri-reply-all-fill"></i>,
      title: "Instant Answers",
      description: "Get quick responses to your questions through our live chat feature during business hours.",
      details: ["Look for the chat icon in the bottom right corner!"],
      availability: "During business hours"
    }
  ];

   const trustElements = [
    {
      icon: <SupportIcon />,
      title: "24/7 On-Trip Support",
      description: "Your dedicated travel concierge is just a call away, even while you're on your journey."
    },
    {
      icon: <ExpertIcon />,
      title: "Local Expertise",
      description: "Our team has firsthand experience in every destination we offer."
    },
    {
      icon: <ShieldIcon />,
      title: "Fully Protected Bookings",
      description: "Your payments are secure and all our trips are fully insured for your peace of mind."
    },
    {
      icon: <StarIcon />,
      title: "Customized Just for You",
      description: "Every itinerary is handcrafted to match your unique travel style and preferences."
    }
  ];

   const faqItems = [
    {
      question: "How far in advance should I book my trip?",
      answer: "We recommend booking 3-6 months in advance for the best availability and prices, especially for peak seasons."
    },
    {
      question: "Do you handle visa and documentation assistance?",
      answer: "Yes! We provide comprehensive guidance and checklists for all required travel documents."
    },
    {
      question: "What if I need to make changes to my booking?",
      answer: "We offer flexible change policies. Contact us at least 30 days before departure for most changes."
    },
    {
      question: "Are your tours suitable for families with children?",
      answer: "Absolutely! We specialize in creating family-friendly itineraries that delight all age groups."
    }
  ];


  
  
  return (
    <>
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-teal-500 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl text-orange-400 font-bold mb-4">Let's Start Your Journey Together</h1>
          <p className="text-xl md:text-2xl mb-8">Have questions? Ready to plan your adventure? We're here to help turn your travel dreams into reality.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <div className='items-center flex flex-col justify-center'>
            <i className="ri-chat-1-fill text-3xl"></i>
             <button 
              onClick={scrollToForm}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition duration-300"
            >
              Send a Message
            </button>
            </div>
<div className='flex flex-col justify-center'>
  <i class="ri-phone-fill text-3xl"></i>
<a 
              href="tel:+15551234567" 
              className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition duration-300 text-center"
            >
              Call Now
            </a>
</div>
          
          </div>
        </div>
      </section>

      {/* Contact Methods & Form */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Methods */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-8">Choose Your Preferred Way to Connect</h2>
              <div className="space-y-8">
                {contactMethods.map((method, index) => (
                  <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                    <div className="flex items-start mb-4">
                      <div className="bg-blue-100 p-3 rounded-lg mr-4 text-blue-600">
                        {method.icon}
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-gray-800">{method.title}</h3>
                        <p className="text-gray-600 mt-1">{method.description}</p>
                      </div>
                    </div>
                    <div className="ml-14">
                      <ul className="text-gray-700 space-y-1">
                        {method.details.map((detail, i) => (
                          <li key={i}>{detail}</li>
                        ))}
                      </ul>
                      <p className="text-sm text-gray-500 mt-2">{method.availability}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Office Info */}
              <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 mt-8">
                <div className="flex items-start mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg mr-4 text-blue-600">
                    <LocationIcon />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">Visit Our Office</h3>
                    <p className="text-gray-600 mt-1">Come see us in person to discuss your travel plans</p>
                  </div>
                </div>
                <div className="ml-14">
                  <p className="text-gray-700">123 Adventure Lane, Suite 100</p>
                  <p className="text-gray-700">Wanderlust City, WL 10101</p>
                  <div className="flex items-center mt-2 text-sm text-gray-500">
                    <ClockIcon />
                    <span className="ml-2">Monday - Friday: 9:00 AM - 6:00 PM | Saturday: 10:00 AM - 4:00 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div id="contact-form">
              <h2 className="text-3xl font-bold text-gray-800 mb-8">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="bg-white p-6 pb-[55px] rounded-xl shadow-md border border-gray-100">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 mb-2">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-gray-700 mb-2">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label htmlFor="phone" className="block text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="interest" className="block text-gray-700 mb-2">I'm Interested In *</label>
                    <select
                      id="interest"
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select an option</option>
                      <option value="beach">Beach Getaways</option>
                      <option value="mountain">Mountain Adventures</option>
                      <option value="cultural">Cultural Tours</option>
                      <option value="luxury">Luxury Escapes</option>
                      <option value="custom">Custom Itinerary</option>
                      <option value="general">General Inquiry</option>
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label htmlFor="message" className="block text-gray-700 mb-2">Your Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    placeholder="Tell us about your dream trip, any specific requirements, or questions you have..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
                >
                  Start My Adventure
                </button>
              </form>
               <div className='mt-10 h-[425px] overflow-hidden rounded-b-2xl'>
                <video src={videosection.truckingvideo} className='w-full rounded-2xl object-cover' autoPlay loop>
                </video>
                </div>
            </div>
           
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-gray-100 py-12 px-4 ">
        <div className="max-w-7xl mx-15">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Why Travelers Trust Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustElements.map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm text-center border border-gray-200">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Common Questions</h2>
          <div className="space-y-4">
            {faqItems.map((item, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <button
                  className="w-full text-left p-6 flex justify-between items-center focus:outline-none cursor-pointer"
                  onClick={() => toggleFaq(index)}
                >
                  <span className="text-lg font-semibold text-gray-800">{item.question}</span>
                  <svg
                    className={`w-5 h-5 text-gray-500 transform transition-transform ${activeFaq === index ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </button>
                {activeFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-blue-600 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Your Next Adventure is Waiting</h2>
          <p className="text-xl mb-8">Don't put your dreams on hold. Reach out today and let's create unforgettable memories together.</p>
          <a
            href="#contact-form"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition duration-300"
          >
            Get My Custom Quote
          </a>
        </div>
      </section>
    </div>
     <Footer/>
     </>
  );
};

export default ContactPage;