import data from '../db/data.jsx'
import Categories from "../filters/Categories"
import Colors from "../filters/Colors"
import Pricerange from "../filters/Pricerange"
import Rating from "../filters/Rating"
import { useState } from 'react'
import { FaBars } from 'react-icons/fa';
import { IoClose } from 'react-icons/io5';

const Sidebar = () => {
    const [open, setOpen] = useState(false);

    //   console.log(data  );
    const allCategories = [...new Set(data.map(item => item.category))];
    const allColors = [...new Set(data.map(item => item.color))];
    const allStars = [...new Set(data.map(item => item.starCount))];


  return (
    <div className='md:w-60 w-38'>

        <div 
                onClick={()=> setOpen(!open)}
                className=' w-60 md:pl-40 mt-6 font-semibold text-lg flex items-center justify-center gap-2 '
            > 
            <span>{ open ? "close" : "open" }</span>
            { open ? <IoClose />  : <FaBars />  }
                
        </div>

        { open && (

           <div className=' flex-shrink-0 bg-gradient-to-b from-blue-500 to-purple-200 px-4 py-8 shadow-lg shadow-gray-500 space-y-6'>
                
                   {/* show categories */}
                <div>
                    

                        
                                <h1 className='text-slate-600'> Category </h1>


                        <div>
                                <input type="radio" name="color" id="green" className='appearance-none border-3 p-[4px] border-cyan-700 bg-gray-300 hover:border-cyan-500 checked:scale-[1.5] rounded-full'/>
                                <label htmlFor="green" className="ml-2"> All </label>
                        </div>
                        
                        { allCategories.map((item,index)=> (
                            <Categories 
                                key={index}
                                label = {item}
                                inputCss = 'appearance-none border-3 p-[4px] border-cyan-700 bg-white hover:border-cyan-500 checked:bg-slate-600 rounded-full'
                            />
                        ))
                        }

                </div>
       

                <Pricerange />

             {/* show colors  */}
                <div>
                        <h1 className='text-slate-600'> Colors </h1>
                        <div className='flex text-center md:gap-2 gap-1'>

                            <div>
                                <input type="radio" name="color" id="green" className='appearance-none border-3 p-[4px] border-cyan-700 bg-gray-300 hover:border-cyan-500 checked:scale-[1.5] rounded-full'/>
                                <label htmlFor="green" className='text-sm'> All </label>
                            </div>

                            { allColors.map((item,index)=> (
                                <Colors 
                                    key={index}
                                    label = {item}
                                    style={{ background: item}}
                                    inputCss = 'appearance-none border-3 p-[4px] border-cyan-700 hover:border-cyan-500 checked:scale-[1.5] rounded-full'
                                />
                                ))
                            }

                        </div>

                </div>


             {/* show rating stars */}
                <div>
                        <h1 className='text-slate-600'> Rating </h1>
                        <div>
                                <input type="radio" name="rating" id="green" className='appearance-none border-3 p-[4px] border-cyan-700 bg-gray-300 hover:border-cyan-500 checked:scale-[1.5] rounded-full'/>
                                <label htmlFor="green" className="ml-2"> All </label>
                        </div>
                        { allStars.map((item,index)=> (
                            <Rating 
                                key={index}
                                label = {item}
                                inputCss = 'appearance-none border-3 p-[4px] border-cyan-700 bg-white hover:border-cyan-500 checked:scale-[1.5] rounded-full'
                            />
                        ))
                        }

                </div>


                
            
           </div>

        )}

    </div>          

    )
          
}



export default Sidebar