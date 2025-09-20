import { useEffect, useState } from 'react';
import data from '../db/data'
import { BsHandbagFill } from 'react-icons/bs';
import {Swiper, SwiperSlide} from 'swiper/react';
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/pagination';

import {Grid, Pagination } from 'swiper/modules'


const Main = () => {

    const [show,setShow] = useState([]);

      useEffect(()=>{
        setShow(data);
        }, [])
   
  return (

        <Swiper className=' w-full md:ml-8 ml-2 md:px-6 px-2 py-8 mt-6'
            modules={[Grid,Pagination ]}
            pagination= {{clickable: true}}
            spaceBetween={20}
            slidesPerView={4}
            grid={{ rows:2}}
             breakpoints={{
                        0:   { slidesPerView: 1, grid: { rows: 4 } },
                        768: { slidesPerView: 4, grid: { rows: 1 } },
                    }}
        >
       { data && (
        data.map((item,i)=>(

            <SwiperSlide key={i}>
                <div  className=' w-64 shadow-lg rounded-lg px-4 py-4 bg-white flex flex-col justify-between'>
                    <img src={item.img} alt={item.title} className='mb-6 h-36'/>
                    <div>
                        <h2 className='text-md font-semibold '> {item.title} </h2>
                        <p className='flex items-center gap-2'>
                            <span className='flex md:text-base text-sm'> {item.star} {item.star}{item.star}{item.star}{item.star}</span>
                            <span className='text-sm md:text-base'>123 reviews</span>
                        </p>
                        <p className='flex gap-2 items-center'>
                            <del className='text-slate-600'>$450</del>
                            <span>$225</span>
                            <BsHandbagFill className='ml-24'/>
                        </p>
                    </div>
                    
                </div>
            </SwiperSlide>
        ))         
       )
       }
       </Swiper>

    
  )
}

export default Main