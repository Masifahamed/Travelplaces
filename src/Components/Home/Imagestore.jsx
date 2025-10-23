import React from 'react'
import { touristplace } from '../../Utils/constant'
import { icons } from '../../Utils/constant'
import Imagecards from './Imagecards'
const tourimages=[
  {
    id:111,
    title:'london',
    photo:touristplace.place1,
    location:icons.location,
    city:'wasignton',
    price:1500,
    featured:'new york',
    avgrating:touristplace.star,
    reviews:'4.5'
  },
  {
    id:112,
    title:'japan',
    photo:touristplace.place2,
    city:'tokyo',
    price:1500,
    location:icons.location,
    featured:'new york',
    avgrating:touristplace.star,
    reviews:'4.5'
  },
  {
    id:113,
    title:'france',
    photo:touristplace.place3,
    city:'paris',
    location:icons.location,
    price:1500,
    featured:'new york',
    avgrating:touristplace.star,
    reviews:'4.5'
  },
  {
    id:114,
    title:'England',
    photo:touristplace.place4,
    city:'Zermatt',
    price:1500,
    location:icons.location,
    featured:'new york',
    avgrating:touristplace.star,
    reviews:'4.5'
  },
  {
    id:115,
    title:'china',
    photo:touristplace.place5,
    city:'hongkong',
    price:1500,
    location:icons.location,
    featured:'new york',
    avgrating:touristplace.star,
    reviews:'4.5'
  },
  {
    id:116,
    title:'belgium',
    photo:touristplace.place6,
    city:'Bruges',
    price:1500,
    location:icons.location,
    featured:'new york',
    avgrating:touristplace.star,
    reviews:'4.5'
  }
]
const Imagestore = () => {
  return (
    <>
    {
        tourimages.map((item,index)=>
      <div key={index}>
<Imagecards item={item}/>
     </div>
        )
    }
    </>
  )
}

export default Imagestore