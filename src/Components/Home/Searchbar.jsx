import React,{useRef} from 'react';
import { icons } from '../../Utils/constant';
import Loginpage from '../../Pages/Loginpage'

const Searchbar = () => {
    const locationRef=useRef('')
    const distanceRef=useRef(0)
    const maxGroupSizeRef=useRef(0)

    const searchHandler=()=>{
      const location =locationRef.current.value
      const distance=distanceRef.current.value
      const maxGroupSize=maxGroupSizeRef.current.value  

      if(location==="" || distance ===""|| maxGroupSize===""){
return alert("All fields are requireds")
      }
      else if(distance<=0 || maxGroupSize<=0){
alert("give minimum one person")
      }
      else{
        alert("you enter successfully all the Fields")
        locationRef.current.value="";
        distanceRef.current.value="";
        maxGroupSizeRef.current.value='';

      }
      }

  return (
     <div className='flex items-center ms-10 justify-center b-black-30 bg-white lg:pb-[20px] lg:pt-5 lg:h-30 lg:w-190 rounded-full sm:w-50  md:w-100'>
                 <div className='lg:ps-10 lg:w-70 sm:w-35 border-r-[5px] lg:h-20 sm:10 rounded-md border-orange-400'>
         <img src={icons.location} alt="location"/>
         <h2>Location</h2>
         <input type="text" placeholder='Where are you going' className='focus:outline-hidden outline-none w-40' ref={locationRef}/>
                 </div>
                 <div className='ps-10 w-70 border-r-[5px] h-20 rounded-md border-orange-400 '>
                   <img src={icons.distance} alt="location" className='inline-block'/>
         <h2>Distance</h2>
         <input type="number" placeholder='Distance K/m'  className='focus:outline-hidden outline-none w-20' ref={distanceRef}/>
                 </div>
                 <div className='ps-10  w-70 z-3'>
                   <img src={icons.people} alt="location" className='inline-block'/>
         <h2>Max People</h2>
         <input type="number" placeholder='0' className='focus:outline-hidden outline-none w-20' ref={maxGroupSizeRef}/>
                 </div>
                 <div className='cursor-pointer me-10 mt-5 z-3'>
            <img src={icons.search} alt="search" className='w-10 h-10' onClick={searchHandler}/>
          </div>
    </div>
  )
}

export default Searchbar;

// import React, { useRef } from 'react';
// import { icons } from '../../Utils/constant';

// const Searchbar = () => {
//     const locationRef = useRef('')
//     const distanceRef = useRef(0)
//     const maxGroupSizeRef = useRef(0)

//     const searchHandler = () => {
//         const location = locationRef
//         const distance = distanceRef
//         const maxGroupSize = maxGroupSizeRef  

//         if(location === "" || distance === "" || maxGroupSize === ""){
//             return alert("All fields are required")
//         }
//         else if(distance <= 0 || maxGroupSize <= 0){
//             alert("Give minimum one person")
//         }
//         else{
//             alert("You entered successfully all the fields")
//             locationRef = "";
//             distanceRef = "";
//             maxGroupSizeRef = '';
//         }
//     }

//     return (
//         <div className='flex flex-col lg:flex-row items-center bg-white shadow-2xl mx-4 lg:mx-10 py-6 px-6 lg:px-8 w-full max-w-4xl rounded-3xl lg:rounded-full border border-gray-200 gap-4 lg:gap-0'>
//             {/* Location Field */}
//             <div className='flex-1 flex items-center gap-4 w-full lg:w-auto lg:pr-8 lg:border-r-2 border-orange-400'>
//                 <img 
//                     src={icons.location} 
//                     alt="location" 
//                     className='w-5 h-5 lg:w-6 lg:h-6 text-gray-600 flex-shrink-0'
//                 />
//                 <div className='flex flex-col w-full'>
//                     <label className='text-xs lg:text-sm font-semibold text-gray-700 mb-1'>Location</label>
//                     <input 
//                         type="text" 
//                         placeholder='Where are you going' 
//                         className='focus:outline-none text-gray-800 placeholder-gray-400 w-full bg-transparent text-base lg:text-lg border-b lg:border-b-0 border-gray-300 lg:border-none pb-1 lg:pb-0'
//                         ref={locationRef}
//                     />
//                 </div>
//             </div>

//             {/* Distance Field */}
//             <div className='flex-1 flex items-center gap-4 w-full lg:w-auto lg:px-8 lg:border-r-2 border-orange-400'>
//                 <img 
//                     src={icons.distance} 
//                     alt="distance" 
//                     className='w-5 h-5 lg:w-6 lg:h-6 text-gray-600 flex-shrink-0'
//                 />
//                 <div className='flex flex-col w-full'>
//                     <label className='text-xs lg:text-sm font-semibold text-gray-700 mb-1'>Distance</label>
//                     <input 
//                         type="number" 
//                         placeholder='Distance km' 
//                         className='focus:outline-none text-gray-800 placeholder-gray-400 w-full bg-transparent text-base lg:text-lg border-b lg:border-b-0 border-gray-300 lg:border-none pb-1 lg:pb-0'
//                         ref={distanceRef}
//                     />
//                 </div>
//             </div>

//             {/* Max People Field */}
//             <div className='flex-1 flex items-center gap-4 w-full lg:w-auto lg:px-8'>
//                 <img 
//                     src={icons.people} 
//                     alt="people" 
//                     className='w-5 h-5 lg:w-6 lg:h-6 text-gray-600 flex-shrink-0'
//                 />
//                 <div className='flex flex-col w-full z-3'>
//                     <label className='text-xs lg:text-sm font-semibold text-gray-700 mb-1'>Max People</label>
//                     <input 
//                         type="number" 
//                         placeholder='0' 
//                         className='focus:outline-none text-gray-800 placeholder-gray-400 w-full bg-transparent text-base lg:text-lg border-b lg:border-b-0 border-gray-300 lg:border-none pb-1 lg:pb-0'
//                         ref={maxGroupSizeRef}
//                     />
//                 </div>
//             </div>

//             {/* Search Button */}
//             <div className='w-full lg:w-auto flex justify-center cursor-pointer lg:justify-end lg:ml-4 mt-2 lg:mt-0'>
//                 <button 
//                     onClick={searchHandler}
//                     className='flex items-center justify-center w-12 h-12 lg:w-14 lg:h-14 bg-orange-500 hover:bg-orange-600 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg cursor-pointer'
//                 >
//                     <img 
//                         src={icons.search} 
//                         alt="search" 
//                         className='w-5 h-5 lg:w-6 lg:h-6 filter cursor-pointer brightness-0 invert'
//                     />
//                 </button>
//             </div>
//         </div>
//     )
// }

// export default Searchbar;