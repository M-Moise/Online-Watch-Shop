import { IoMdAdd } from "react-icons/io";
import { MdOutlineFavoriteBorder } from "react-icons/md";
import { GrFormView } from "react-icons/gr";
import { IoIosGitCompare } from "react-icons/io";

function Hero2(props){
    return(
    
            <div className="flex flex-col py-0">
                <div className="relative group">
                <img src={'/public/images/' + props.WatchImage} alt="HeroImage" className="w-[300px] h-[300px] object-cover pt-20 transition-transform duration-300 hover:scale-110 cursor-pointer" />
                
                <div className="absolute bottom-0 left-0 w-full bg-[#000000] text-xl text-white bg-opacity-50 flex items-center justify-center gap-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <button className="bg-gray-800 cursor-pointer text-white p-2 rounded-full hover:bg-[#333333]"> <IoMdAdd /></button>
                    <button className="bg-gray-800 cursor-pointer p-2 rounded-full hover:bg-[#333333]"><MdOutlineFavoriteBorder /></button>
                    <button className="bg-gray-800 cursor-pointer p-2 rounded-full hover:bg-[#333333]"> <GrFormView /></button>
                    <button className="bg-gray-800 cursor-pointer text-white p-2 rounded-full hover:bg-[#333333]"> <IoIosGitCompare /></button>
                </div>
                </div>
                <div className="flex flex-col items-center gap-2 pt-10">
                    <h3 className="text-2xl font-thin text-gray-500 text-[14px]">{props.Type}</h3>
                    <h2 className="text-4xl font-bold text-gray-400 text-[20px]">{props.WatchName}</h2>
                    <p className="text-gray-300 text-xl">${props.Price.toFixed(2)}</p>
                </div>
            </div>
        
    );

}
export default Hero2