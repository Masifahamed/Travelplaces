import { touristplace,icons } from '../../Utils/constant'
//import { Link, NavLink } from "react-router-dom"
import Bookbtn from './Bookbtn'
const Imagecards = ({item}) => {
  const {id,title,photo,city,price,location,featured,avgrating,reviews}=item
  return (
    <>
   <div className='inline-block me-10 ms-10 mb-10 bg-white shadow-2xl pb-5 rounded-3xl' >
           <img src={photo} alt="touristplace" className='rounded-3xl '/>
          <div className='p-5 flex  gap-3 items-center'>
            <div className='w-[5rem] flex gap-1 items-center'>
           <img src={location} alt="location" className='h-5 w-5'/>
          <p className='text-2xl'> {title}</p>
          </div>
           <span className='ms-[160px] me-4 flex'>
           <img src={avgrating} alt="star" className='w-7 h-7 mt-2' />
           <p className='mt-3'>{reviews}</p>
           </span>
           </div>
           <div className='ms-5 pb-2'>
             <h3 className='font-bold '>{city}</h3>
           </div>
           <div className='grid grid-cols-2 items-center text-white-300'>
            <div>
             <p className='text-grey-200 ps-5'> <span className='text-orange-500'>₹{price}</span> /per person</p>
             </div>
             <div className='ms-[50px]'>
             <Bookbtn />
             </div>
           </div>
            </div>
       </>
  )
}

export default Imagecards