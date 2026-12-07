function Card2(props){
    return(
    
           <div className="h-120 w-150 bg-cover bg-center bg-no-repeat items-center justify-center flex flex-col transition-transform duration-300 hover:scale-110 cursor-pointer" style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)),  url(/public/images/${props.Watch})` }}>

           
            
            <h1 className="text-white text-4xl font-inter py-6">{props.Title1}</h1>
            <button className="bg-[#fbba72] text-[#000000] font-inter py-2 px-6 rounded-2xl hover:bg-[#fbb96d]">
              {props.ButtonName}
            </button>

            </div>
           
        
    );

}
export default Card2