function Card(props){
    return(
    
           <div className="h-80 w-150 bg-cover bg-center bg-no-repeat items-end justify-center px-4 flex flex-col transition-transform duration-300 hover:scale-105 cursor-pointer" style={{ backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.5)),  url(/public/images/${props.Watch})` }}>

           
            {/* <div className="flex flex-col text-end gap-2"> */}
            <h1 className="text-white text-2xl font-inter py-6 px-6">{props.Title1} <br /> {props.Title2}</h1>
            <p className="  text-xl text-[#ffd29d] font-inter py-6 px-6">
              {props.Content}
            </p>
            {/* </div> */}

            </div>
           
        
    );

}
export default Card