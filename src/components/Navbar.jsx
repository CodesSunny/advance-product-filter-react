import { RiHeart3Line } from "react-icons/ri";
import { BsHandbagFill } from 'react-icons/bs';
import { FaUser } from 'react-icons/fa6';

const Navbar = () => {
  return (
    <div className="mt-6 flex-1 h-18 flex justify-between gap-2 items-center px-2 md:px-8">
        <div>
            <input type="text" placeholder="search ur item here..." className="ml-2 bg-gray-200 rounded-lg h-10 md:py-4 py-2 px-2 md:px-4 w-36 md:w-6/12 focus:shadow-lg hover:bg-white"/>
            <select name="price-options" id="price-options" className="ml-4 mt-2 text-sm bg-gray-200 hover:bg-white rounded-md p-2">
                <option value="low-to-high"> Low to high </option>
                <option value="high-to-low">High  to low </option>
            </select>
            <div className="flex gap-2 mt-2 ml-2 text-md">
                <button className="bg-gray-200 hover:bg-white px-2 py-1 rounded-md "> All </button>
                <button className="bg-gray-200 hover:bg-white px-2 py-1 rounded-md "> Nike </button>
                <button className="bg-gray-200 hover:bg-white px-2 py-1 rounded-md "> Adidas </button>
                <button className="bg-gray-200 hover:bg-white px-2 py-1 rounded-md "> Puma </button>
                <button className="bg-gray-200 hover:bg-white px-2 py-1 rounded-md "> Vans </button>
            </div>
        </div>
        <div className="flex gap-2">
            <RiHeart3Line   />
            <BsHandbagFill />
            <FaUser />
        </div>

    </div>
  )
}

export default Navbar