function Collection(props){
    return(
    
            <div className="flex flex-col gap-10 py-0 bg-[#000000] w-[400px] rounded-lg ">
                
                <img src={'/public/images/' + props.CollectionImage} alt="HeroImage" className="w-[400px] h-[250px] object-cover cursor-pointer rounded-lg transition-transform duration-300 hover:scale-110" />
                <h3 className="flex text-[#ffd29d] font-light items-center justify-center pb-5">{props.Name}</h3>
                
            </div>
    );
         

}
export default Collection