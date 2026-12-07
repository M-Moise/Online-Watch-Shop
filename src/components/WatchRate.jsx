function WatchRate(props){
    return(
    
            <div className="flex flex-rows py-0 gap-5">
                <div>
                <img src={'/public/images/' + props.WatchImage} alt="HeroImage" className="w-[100px] h-[100px] object-cover transition-transform duration-300 hover:scale-110" />
                </div>
                <div className="flex flex-col items-center justify-center gap-2">
                    <h2 className="text-2sm font-thin text-gray-400">{props.WatchName}</h2>
                    <p className="text-gray-300 text-[20px] font-light">${props.Price.toFixed(2)}</p>
                </div>
            </div>
        
    );

}
export default WatchRate