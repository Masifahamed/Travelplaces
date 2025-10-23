import React from 'react'
import { galleryimg } from '../../Utils/constant'
const Gallery = () => {
  return (
    <div>
      <div className='flex flex-col items-center'>
  <h3 className='bg-orange-500 text-center text-black-900 font-inria italic rounded-full px-4 py-2'>
    Know Before You Go
  </h3>
  <h1 className='p-5 font-bold text-4xl font-inria italic ms-5 break-words'>
    Visit Our Customers Tour Gallery
  </h1>
</div>
          <div className="grid grid-cols-4 gap-5 m-10">
  {/* Column 1 */}
  <div className="flex flex-col gap-5">
    <img src={galleryimg.scenery1} alt="scenery1" className="w-full h-auto object-cover transition-[0.5] hover:scale-[1.05]" />
    <img src={galleryimg.scenery5} alt="scenery5" className="w-full h-auto  object-cover transition-[0.5] hover:scale-[1.05]" />
  </div>

  {/* Column 2 */}
  <div className="flex flex-col gap-5">
    <img src={galleryimg.scenery2} alt="scenery2" className="w-full h-auto  object-cover  transition-[0.5] hover:scale-[1.05]" />
    <img src={galleryimg.scenery6} alt="scenery6" className="w-full h-auto  object-cover  transition-[0.5] hover:scale-[1.05]" />
  </div>

  {/* Column 3 */}
  <div className="flex flex-col gap-5">
    <img src={galleryimg.scenery3} alt="scenery3" className="w-full h-auto object-cover  transition-[0.5] hover:scale-[1.05]" />
    <img src={galleryimg.scenery7} alt="scenery7" className="w-full h-auto object-cover  transition-[0.5] hover:scale-[1.05]" />
  </div>

  {/* Column 4 */}
  <div className="flex flex-col gap-5">
    <img src={galleryimg.scenery4} alt="scenery4" className="w-full h-auto  object-cover  transition-[0.5] hover:scale-[1.05]" />
    <img src={galleryimg.scenery8} alt="scenery8" className="w-full h-auto  object-cover  transition-[0.5] hover:scale-[1.05]" />
  </div>
</div>


    </div>
  )
}

export default Gallery