function InnerContent(){
    return(
        <div className="flex flex-row items-center justify-center gap-6  py-25">
            <div>
            <img src="/public/images/watch8.png" alt="WatchImage" className="w-[400px] h-[400px] object-cover rounded-[20px] pr-10 transition-transform duration-300 hover:scale-110" />
            </div>

            <div>
                <h1 className="text-4xl font-bold text-[#F5F5F5]">New Black Collection</h1>
                
                <span className="flex flex-col gap-2 pt-7 pl-4 pb-4"><p className="text-[#F5F5F5]">Clean Design</p>
                <p className="text-[#F5F5F5]">Skin Irony</p>
                <p className="text-[#F5F5F5]">Swatch Art</p>
                </span>
                <span>
                <button className="bg-[#c9a227] text-[#121212] px-4 py-2 rounded-[20px] hover:bg-[#121212] hover:text-[#F5F5F5] transition duration-300">
                Discover More
                </button>
                </span>
            
            </div>
        </div>
    );

}
export default InnerContent