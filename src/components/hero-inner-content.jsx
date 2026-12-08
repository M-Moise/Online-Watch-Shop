import {useEffect, useState} from "react";

function InnerContent(){
    const [show, setShow] =useState(false);

    useEffect(() => {

        const timer =setTimeout(() => setShow(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const base = "transition-all duration-1000 ease-out motion-reduce:transition-none";
    const fromLeft = show ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10";
    const fromRight = show ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10";


    return(
        <div className={`flex flex-row items-center justify-center gap-6  py-20 overflow-hidden ${show ? "opacity-100" :"bg-[#gray-500]"}`}>
            <div>
            <img src="/images/watch8.png" alt="WatchImage" className={`w-[400px] h-[400px] object-cover rounded-[20px] pr-10 transition-transform duration-300 hover:scale-110 delay-[1300ms] ${base} ${fromLeft}` } />
            </div>

            <div >
                <h1 className={`text-4xl font-bold text-[#F5F5F5] delay-[1200ms] ${base} ${fromRight}`}>New Black Collection</h1>
                
                <span className="flex flex-col gap-2 pt-7 pl-4 pb-4"><p className={`text-[#F5F5F5] delay-[1200ms] ${base} ${fromRight}`}>Clean Design</p>
                <p className={`text-[#F5F5F5] delay-[1400ms] ${base} ${fromRight}`}>Skin Irony</p>
                <p className={`text-[#F5F5F5] delay-[1500ms] ${base} ${fromRight}`}>Swatch Art</p>
                </span>
                <span>
                <button className={`bg-[#c9a227] text-[#121212] px-4 py-2 rounded-[20px] hover:bg-[#121212] hover:text-[#F5F5F5] transition duration-300 delay-[1660ms] ${base} ${fromRight}`}>
                Discover More
                </button>
                </span>
            
            </div>
        </div>
    );

}
export default InnerContent