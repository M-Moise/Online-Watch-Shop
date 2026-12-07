function Card(props){
    return(
    
            <div className="flex flex-rows py-0">
                <div>
                <img src={'/public/images/' + props.Watch} alt="HeroImage" className="w-[300px] h-[300px] object-cover transition-transform duration-300 hover:scale-110 cursor-pointer" />
                </div>
                <div className="flex flex-col items-center justify-center gap-2 pr-10">
                    <h3 className="text-2xl font-Inter text-[#F5F5F5] text-[22px] pb-5">{props.Title1} <br /> {props.Title2}</h3>
                    <h2 className="text-4xl font-light text-[#fbba72] text-[20px]">{props.Content}</h2>
                    
                </div>
            </div>
        
    );

}
export default Card