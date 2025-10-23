import React, { useEffect, useState } from 'react'
import Footer from '../Components/Footer';
import motionvideo from '../assets/motionvideo.mp4'
import Searchbar from '../Components/Home/Searchbar';
import '../Components/Home/Home.css' 
import Imagestore from '../Components/Home/Imagestore';


const Tourpage = ( ) => {
  
   const [pagecount,setpagecount]=useState(0)
   const [page,setPage]=useState(0)

   useEffect(()=>{

  const pages =Math.ceil(5/4)
  setpagecount(pages)
   },[page])

  return (
    <>
<div className="relative h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video
        src={motionvideo}
       autoPlay
       loop
        className="absolute top-0 left-0 w-full h-[400px] object-cover"
      />
 {/* Hero Text */}
 <h1 className="relative bottom-40 z-2 text-white text-6xl font-bold">
        search to explore the world
      </h1>
  <span className='absolute top-10 sm:top-20 md:top-30 lg:top-40 xl:top-50 left-4 sm:left-8 md:left-20 lg:left-40 xl:left-60 right-4 sm:right-8 md:right-20 lg:right-auto z-3 flex justify-center'>
    <Searchbar/>
    </span>
    </div>
   <h1 className='text-left ps-[70px] text-5xl font-bold'>Search Result</h1>
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-[3rem] mt-5 mx-10 px-4 lg:px-0'>
   <Imagestore />
   </div>
   {/* <ToursList/> */}
   <div className='flex items-center justify-center mt-4 gap-3  font-bold cursor-pointer' >
    {[...Array(pagecount).keys()].map(number=>(
      <span key={number} id='numberspan' onClick={()=> setPage(number)}
      className={page===number? 'active__page' :''}
      >
        {number +1}
      </span>
    ))}

   </div>
    <Footer/>
    </>
  )
}

export default Tourpage;