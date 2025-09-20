import React from 'react'

const Rating = ({label, inputCss}) => {
  return (
    <div>
        <div>
            <input type="radio" name="rating" id={label}  className={inputCss} />
            <label htmlFor={label} className="ml-2"> {label} </label>
        </div>

         {/* <div>
            <input type="radio" name="rating"  id="one" className=" appearance-none border-3 p-[4px] border-cyan-700 bg-white checked:bg-slate-600 rounded-full "/>
              <label htmlFor="one" className="ml-2">* </label>
         </div>

         <div>
            <input type="radio" name="rating" id="two" className=" appearance-none border-3 p-[4px] border-cyan-700 bg-white checked:bg-slate-600 rounded-full "/>
            <label htmlFor="two" className="ml-2"> ** </label>
         </div>

         <div>
            <input type="radio" name="rating" id="three" className=" appearance-none border-3 p-[4px] border-cyan-700 bg-white checked:bg-slate-600 rounded-full "/>
              <label htmlFor="three" className="ml-2"> *** </label>
         </div>

         <div>
            <input type="radio" name="rating" id="grocery" className=" appearance-none border-3 p-[4px] border-cyan-700 bg-white checked:bg-slate-600 rounded-full "/>
            <label htmlFor="above4" className="ml-2"> Above 4 </label>
         </div> */}
       
    </div>
  )
}

export default Rating