import React from 'react'
import { navbar,icons } from '../Utils/constant'
const Footer = () => {
 
  const year=new Date().getFullYear()
  return (
    
    <>
    <div className='bg-white flex lg:flex-cols m-4 sm:m-6 lg:m-10 p-6 sm:p-8 lg:p-10 gap-6 sm:gap-8 lg:gap-10'>
      <div className='justify-center lg:justify-start text-center lg:text-left'>
      <img src={navbar.img1} alt="world" className='mx-auto lg:mx-0' />
      <p className='w-full lg:w-80 mt-2 text-black-200 text-sm sm:text-base'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sunt iure, deleniti officia nobis, repellat earum repudiandae </p>
     <div className='flex gap-2 mt-5 justify-center lg:justify-start'>
      <img src={icons.youtube} alt="youtube" className='w-8 h-8 sm:w-10 sm:h-10'/>
      <img src={icons.github} alt="github" className='w-8 h-8 sm:w-10 sm:h-10' />
      <img src={icons.facebook} alt="facebook" className='w-8 h-8 sm:w-10 sm:h-10' />
      <img src={icons.insta} alt="instagram" className='w-8 h-8 sm:w-10 sm:h-10'/>
     </div>
      </div>
      <div className='flex flex-col sm:flex-row lg:flex gap-20 sm:gap-25 lg:gap-35 mt-8 sm:mt-12 lg:mt-20'>
      <div className='text-center sm:text-left'>
<h1 className='text-black-500 text-lg sm:text-[20px] font-bold mb-4 sm:mb-5'>Discover</h1>
<ul className='text-sm sm:text-[15px] text-gray-400 flex flex-col gap-3 sm:gap-5'>
  <li>Home</li>
  <li>About</li>
  <li>Tour</li>
</ul>
      </div>

   <div className='text-center sm:text-left'>
<h1 className='text-black-500 text-lg sm:text-[20px] font-bold sm:mb-5'> Quick Link</h1>
<ul className='text-sm sm:text-[15px] text-gray-400 flex flex-col gap-3 sm:gap-5'>
  <li>Gallery</li>
  <li>Login</li>
  <li>Register</li>
</ul>
    </div>
<div className='text-center sm:text-left'>
<h1 className='text-black-500 text-lg sm:text-[20px] font-bold mb-4 sm:mb-5'>Contact</h1>
<ul className='text-sm sm:text-[15px] text-gray-400 flex flex-col gap-4 sm:gap-5 mt-2'>
  <li className='flex flex-col sm:flex-row gap-2 sm:gap-3 items-center sm:items-start'>
    <div className='flex gap-1 me-3'>
    <img src={icons.location} alt="location" className='w-5 h-5' />
    <h3 className='text-black font-medium'>Address:</h3>
    </div>
<span className='sm:mt-0.5'>Keelapallivasal, street, Thirumangalam.</span>

  </li>
   <li className='flex flex-col sm:flex-row gap-2 sm:gap-3 items-center sm:items-start'>
    <div className='flex gap-1 me-3'>
    <img src={icons.email} alt="email" className='w-5 h-5' />
<h3 className='text-black font-medium'>Email:</h3>
</div>
<span className='sm:mt-0.5'>masifahamedu@gmail.com</span>
    </li>
   <li className='flex flex-col sm:flex-row gap-2 sm:gap-3 items-center sm:items-start'>
    <div className='flex gap-1'>
    <img src={icons.phone} alt="phone" className='w-5 h-5'/>
    <h3 className='text-black'>Phone:</h3>
    </div>
   <span className='sm:mt-0.5'>+91 8438557945</span> 
    </li>
</ul>
    </div>
    </div>
    </div>
    <p className='text-center mb-5 text-gray-500 space-2xl text-sm sm:text-base px-4'>Copyright {year}.design and developed by Masif Ahamed.All right reserved</p> 
    </>
  )
}

export default Footer