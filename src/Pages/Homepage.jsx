import {heroimage, touristplace} from '../Utils/constant'
import Weathercards from '../Components/Home/Weathercards'
import Gallery from '../Components/Home/Gallery'
import Carousel from '../Components/Home/Carousel'
import Footer from '../Components/Footer'
import travelvideo from '../assets/travelvideo.mp4'
import '../Components/Home/Home.css'
import Imagestore from '../Components/Home/Imagestore'

const Homepage = () => {
  return (
<>
          {/* Hero Section */}
<section className='hero-img hero_section mt-4 md:mt-8 xl:mt-[50px] me-7 xl:font-medium'>
  {/* Hero Background Image */}
  <img
    src={heroimage.img2}
    alt="Hero Background"
    className="w-full max-w-md mx-auto sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:absolute xl:top-10 xl:left-80 xl:z-2 xl:object-cover xl:w-200 xl:justify-center xl:h-200"
  />
  
  {/* Hero Content */}
  <div className='hero_content flex flex-col ms-7 lg:flex-row lg:items-center lg:gap-8 xl:flex'>
    {/* Text Content */}
    <div className='flex-1 mt-6 lg:z-4 lg:mt-0'>
      <h3 className='bg-orange-500 lg:ms-7 inline-block w-auto px-4 py-2 mx-4 lg:mx-0 text-lg md:text-xl text-black-900 font-inria italic font-bold rounded-4xl'>
        Know Before You Go
      </h3>
      <h1 className='p-4 lg:p-5 font-bold text-2xl sm:text-3xl md:text-4xl font-inria italic ms-4 lg:ms-5 break-words'>
        Traveling opens the door <br className='hidden sm:block' />
        to create <span className='text-orange-400'>memories</span>
      </h1>
      <p className='w-full max-w-lg mx-4 lg:mx-0 lg:ms-10 lg:w-120 text-sm md:text-base'>
        Life is short and unpredictable — anything can happen at any moment. So don’t just save your life for later, live it now! Take a break, relax, and fill your days with happiness. Travel to beautiful places around the world, explore new horizons, and create memories that will stay with you forever. In the end, it’s not the things we own, but the wonderful moments we’ve lived that truly matter. 🌍✨
      </p>
    </div>
    
    {/* Image/Video Content */}
    <div className='image-content flex flex-col sm:flex-row gap-4 lg:gap-5 mt-6 lg:mt-0 justify-center items-center'>  
      <div className='hero-img z-4'>    
        <img src={touristplace.mountain} alt="tourist image" className='w-24 h-32 sm:w-28 sm:h-36 md:w-32 md:h-40 lg:w-100 lg:h-120' />
      </div>
      <div className='hero-img mt-4 sm:mt-15 z-4'>
        <video src={travelvideo} alt="sunrise" className='w-24 h-32 sm:w-28 sm:h-36 md:w-32 md:h-40 lg:w-100 lg:h-120 object-cover rounded-3xl lg:rounded-[50px]' muted autoPlay loop/>
      </div>  
      <div className='hero-img z-4 mt-4 sm:mt-25'>    
        <img src={touristplace.sunrise} alt="tourist image" className='w-24 h-32 sm:w-28 sm:h-36 md:w-32 md:h-40 lg:w-100 lg:h-120' />
      </div>
    </div>
  </div>
  
  
  {/* Services Section */}
  <div className='flex flex-col items-center mt-5'>
  <h3 className=' text-center text-red-700 text-2xl z-3 font-inria italic'>
    What We Serve
  </h3>
  <h1 className='p-5 font-bold text-4xl font-inria italic ms-5 break-words'>
    We offer our best Services
  </h1>
</div>
  <div className='flex flex-cols gap-[40px] mx-12 items-center'>
      <Weathercards/>
    </div>
</section>

{/* Tours Section */}
<section className='mt-8 lg:mt-10  px-4 lg:px-0'>
  <div className='flex flex-col items-center'>
  <h3 className='bg-orange-500 text-center text-black-900 font-inria italic rounded-full px-4 py-2'>
    Explore
  </h3>
  <h1 className='p-5 font-bold text-4xl font-inria italic ms-5 break-words'>
    Our Featured Tours
  </h1>
</div>
  
  {/* Explore Section */}
  <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-[3rem] mt-5 mx-10 px-4 lg:px-0'>
    <Imagestore  />
  </div>
</section>

{/* Experience Section */}
<section className='mt-8 lg:mt-5 grid grid-cols-1 lg:grid-cols-2 mx-[2rem] gap-[17rem] px-4 lg:px-0'>
  {/* Left Side */}
  <div className='mx-4 lg:ms-10 order-2 lg:order-1'>
    <div className='flex flex-col gap-5'>
    <h3 className='bg-orange-500 text-center w-[150px] text-black-900 font-inria italic rounded-full px-4 py-2'>
      Experience 
    </h3>
    <h2 className='font-bold text-4xl font-inria italic  break-words'>
      With Our all experience 
      We Will serve you
    </h2>
    </div>
    <div className='flex items-center'>
    <p className='mt-4 lg:mt-7 w-[400px] text-sm md:text-base'>
      Lorem ipsum dolor sit amet consectetur, adipisicing elit. Odio, nisi reiciendis? Quibusdam blanditiis incidunt 
    </p>
    </div>
    <div className='flex flex-col sm:flex-row gap-6 lg:gap-10 mt-6 lg:mt-15'>
      <div className='text-center sm:text-left'>
        <h1 className='bg-orange-400 text-white py-3 px-4 rounded-[5px] w-auto inline-block text-lg md:text-xl'>12K+</h1>
        <p className='mt-3 lg:mt-5 text-sm md:text-base'>Success Trip</p>
      </div>
      <div className='text-center sm:text-left'>
        <h1 className='bg-orange-400 text-white py-3 px-4 rounded-[5px] w-auto inline-block text-lg md:text-xl'>2K</h1>
        <p className='mt-3 lg:mt-5 text-sm md:text-base'>Success Trip</p>
      </div>
      <div className='text-center sm:text-left'>
        <h1 className='bg-orange-400 text-white py-3 px-4 rounded-[5px] w-auto inline-block text-lg md:text-xl'>15K+</h1>
        <p className='mt-3 lg:mt-5 text-sm md:text-base'>Success Trip</p>
      </div>
    </div>
  </div>
  
  {/* Right Side - Image */}
  <div className='order-1 lg:order-2 flex items-center'>
    <img src={touristplace.mantravel} alt="Touristplace" className=' max-w-md lg:w-120 lg:h-120 object-cover'/>
  </div>
</section>

{/* Gallery */}
<div className='flex items-center mx-10'>
<Gallery />
</div>
{/* Testimonials */}
<div className='flex flex-col items-center mt-[50px]'>
  <h3 className='bg-orange-500 text-center  text-black-900 font-inria italic rounded-full px-4 py-2'>
    Fans love
  </h3>
  <h1 className='p-5 font-bold text-4xl font-inria italic ms-5 break-words'>
    What our Fans saying about us
  </h1>
</div>
<Carousel/>

{/* Newsletter Section */}
<div className="flex flex-col lg:flex-row lg:items-center bg-blue-300 ps-10 mt-[20px] gap-8">
  {/* Input with button */}
  <div className="flex-1 ms-[33px]">
     <h2 className='mb-5 font-bold text-2xl w-[500px]'>Subscribe now to get useful Traveling information</h2>
    <div className="relative max-w-md">
      <input
        type="text"
        placeholder="Enter your email"
        className="w-full ps-5 py-3 bg-white rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 md:text-base"
      />
      <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-orange-400 text-white px-4 py-2 rounded hover:bg-orange-500 transition-colors cursor-pointer text-sm md:text-base">
        Subscribe
      </button>
    </div>
    <div className="mt-4">
     
      <p className="text-base text-gray-600 font-normal max-w-lg">
        Lorem ipsum dolor sit amet. Lorem ipsum dolor sit, amet consectetur adipisicing elit. Ipsum, dolor.
      </p>
    </div>
  </div>

  {/* Image */}
  <div className="flex justify-center ms-[13rem] flex-1">
    <img
      src={touristplace.travelguy}
      alt="TravelMan"
      className="w-[400px] h-[400px] object-fill "
    />
  </div>
</div>
<Footer/>
        </>
  )
} 

export default Homepage;