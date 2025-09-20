
const Pricerange = () => {
  return (
    <div>
        <h1 className="text-gray-700">Price-range </h1>
        <div>
            <input type="radio" name="price" id="all"  className=" appearance-none border-3 p-[4px] border-cyan-700 bg-white checked:bg-slate-600 rounded-full "/>
            <label htmlFor="all" className="ml-2"> All </label>
        </div>

         <div>
            <input type="radio" name="price"  id="range1" className=" appearance-none border-3 p-[4px] border-cyan-700 bg-white checked:bg-slate-600 rounded-full "/>
              <label htmlFor="range1" className="ml-2"> $50 - $100 </label>
         </div>

         <div>
            <input type="radio" name="price" id="range2" className=" appearance-none border-3 p-[4px] border-cyan-700 bg-white checked:bg-slate-600 rounded-full "/>
            <label htmlFor="range2" className="ml-2"> $100 - $150 </label>
         </div>

         <div>
            <input type="radio" name="price" id="range3" className=" appearance-none border-3 p-[4px] border-cyan-700 bg-white checked:bg-slate-600 rounded-full "/>
              <label htmlFor="range3" className="ml-2"> $150 - $200 </label>
         </div>

         <div>
            <input type="radio" name="price" id="range4" className=" appearance-none border-3 p-[4px] border-cyan-700 bg-white checked:bg-slate-600 rounded-full "/>
            <label htmlFor="range4" className="ml-2"> Over $200  </label>
         </div>
       
    </div>
  )
}

export default Pricerange