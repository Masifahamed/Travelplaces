import React from 'react'
import { icons } from '../../Utils/constant'
const Weathercards = () => {
  const servicedata=[
    {
     title:'Calculate',
      desc:'We make your journey smarter and more comfortable! Our system checks the weather of your destination and suggests perfect outfits, essentials, and best places to visit — so you can travel worry-free and enjoy every moment. ✈️✨'
    },
    {
title:'Best Tour Guide',
desc:'Discover every destination like never before! Our friendly tour guides bring each place to life with exciting stories, local secrets, and hidden gems. From cultural insights to the best photo spots, we make sure you don’t just visit — you truly experience the journey! ✈️✨'
    },
     {
title:'Customization',
desc:'We plan your trip just the way you like! From travel, food, and stays to places you want to explore — everything fits your style and budget. Adventure, culture, or luxury — whatever you choose, we’re here to make it unforgettable! ✨🌍'
    },
  ]
  return (
   <>
   <div className='lg:grid lg:grid-cols-3 lg:gap-[2rem] sm:grid sm:grid-cols-1 sm:gap-[2rem]'>
                <div className='mt-10 h-75 w-100 shadow-2xl bg-white flex flex-col items-center rounded-4xl'>
                  <img src={icons.cloud} alt="cloud" className='w-20 h-20' /><br />
                  <h3 className='text-1xl font-bold'>{servicedata[0].title}</h3><br />
                  <p className='ps-3 w-[380px]'>{servicedata[0].desc}</p>
                </div>
                <div className='ps-3 pe-3 mt-10 h-75 w-100  flex flex-col items-center w-70 shadow-2xl bg-white rounded-4xl'>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className='w-15 h-15 text-orange-400' fill="currentColor"><path d="M13 8V16C13 17.6569 11.6569 19 10 19H7.82929C7.41746 20.1652 6.30622 21 5 21C3.34315 21 2 19.6569 2 18C2 16.3431 3.34315 15 5 15C6.30622 15 7.41746 15.8348 7.82929 17H10C10.5523 17 11 16.5523 11 16V8C11 6.34315 12.3431 5 14 5H17V2L22 6L17 10V7H14C13.4477 7 13 7.44772 13 8Z"></path></svg><br />
                  <h3 className='text-1xl font-bold'>{servicedata[1].title}</h3><br />
                  <p className='ps-3'>{servicedata[1].desc}</p>
                </div>
                <div className='ps-3 pb-3 pe-3 mt-10 h-75  w-100 flex flex-col items-center shadow-2xl bg-white rounded-4xl'>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className='w-15 h-15 text-orange-400' fill="currentColor"><path d="M12 14V16C8.68629 16 6 18.6863 6 22H4C4 17.5817 7.58172 14 12 14ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM12 11C14.21 11 16 9.21 16 7C16 4.79 14.21 3 12 3C9.79 3 8 4.79 8 7C8 9.21 9.79 11 12 11ZM14.5946 18.8115C14.5327 18.5511 14.5 18.2794 14.5 18C14.5 17.7207 14.5327 17.449 14.5945 17.1886L13.6029 16.6161L14.6029 14.884L15.5952 15.4569C15.9883 15.0851 16.4676 14.8034 17 14.6449V13.5H19V14.6449C19.5324 14.8034 20.0116 15.0851 20.4047 15.4569L21.3971 14.8839L22.3972 16.616L21.4055 17.1885C21.4673 17.449 21.5 17.7207 21.5 18C21.5 18.2793 21.4673 18.551 21.4055 18.8114L22.3972 19.3839L21.3972 21.116L20.4048 20.543C20.0117 20.9149 19.5325 21.1966 19.0001 21.355V22.5H17.0001V21.3551C16.4677 21.1967 15.9884 20.915 15.5953 20.5431L14.603 21.1161L13.6029 19.384L14.5946 18.8115ZM18 19.5C18.8284 19.5 19.5 18.8284 19.5 18C19.5 17.1716 18.8284 16.5 18 16.5C17.1716 16.5 16.5 17.1716 16.5 18C16.5 18.8284 17.1716 19.5 18 19.5Z"></path></svg><br />
                  <h3 className='text-1xl font-bold'>{servicedata[2].title}</h3><br />
                  <p className='px-4'>{servicedata[2].desc}</p>
                </div>
    </div>
    </>            
              
  )
}

export default Weathercards