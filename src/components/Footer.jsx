import { FaFacebookF } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdOutlineEmail } from "react-icons/md";
import { FaInstagram } from "react-icons/fa";

function Footer(){
    return(
        <div className="bg-[#000000] py-10 flex flex-col gap-10 items-center justify-center">
            <h1 className="text-gray-300 text-4xl font-bold">MOISE'S SHOP</h1>
            <p className="text-gray-500 text-[14px]">Lorem Ipsum has been the industry's standard dummy text ever since the 1500s. Lorem ipsum dolor sit amet, consectetur Nulla <br />fringilla purus Lorem ipsum dosectetur adipisicing elit at leo dignissim congue. Mauris elementum accumsan leo vel tempor.</p>


            <div className="flex flex-rows items-center justify-center gap-5 text-gray-500 text-[14px]">
                <FaFacebookF />
                <FaXTwitter />
                <MdOutlineEmail />
                <FaInstagram />
            </div>
             
             <div className="flex items-center justify-between text-gray-500 text-[18px] gap-2 transition-transform duration-300 hover:scale-110">
            <p className="text-gray-500 text-[14px]">Customer Service</p>
            <p className="text-gray-500 text-[14px]">Privacy Policy</p>
            <p className="text-gray-500 text-[14px]">Terms and Conditions</p>
            <p className="text-gray-500 text-[14px]">Best Sellers</p>
            <p className="text-gray-500 text-[14px]">Manufacturers</p>
            </div>

            <p className="text-gray-500 text-[14px]">© 2022 Nasatheme - All Right reserved!</p>


        </div>
    );
}

export default Footer