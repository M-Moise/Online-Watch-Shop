import { useState } from 'react'
import Nav from './components/nav'
import InnerContent from './components/hero-inner-content'
import Hero2 from './components/hero2'
// import Nav2 from './components/nav2'
import TopNav from './components/topnav'
import { CgMenuGridR } from "react-icons/cg";
import { MdFavoriteBorder } from "react-icons/md";
import { RiShoppingBag2Line } from "react-icons/ri";
import { BiSearchAlt } from "react-icons/bi";
import Card from './components/cards'
import Collection from './components/Collection'
import WatchRate from './components/WatchRate'
import { AiFillApple } from "react-icons/ai";
import { AiFillAmazonCircle } from "react-icons/ai";
import { AiOutlineBehanceSquare } from "react-icons/ai";
import { AiFillCodeSandboxCircle } from "react-icons/ai";
import { AiFillMediumSquare } from "react-icons/ai";
import Card2 from './components/card2'
import Footer from './components/Footer'



function App() {

  return (
    <>
      <div className="bg-[#000000]">




        <div className=" bg-[url('/public/images/hero-background-image.jpg')] bg-cover bg-center bg-no-repeat h-[900px]">

        <div className=" p-2 ml-[5%] mr-[5%]">
        <TopNav  brandName="Add everything or remove it.."
        items1={["English", "Spanish", "French", "Arabic"]}
        items2={["Dolars", "Euros", "Pounds", "Yen", "Rwandan Franc"]}
        rightnav="Login /"
        rightnav2="Register"
        />
        
        
         <Nav brandName="elessi"  
      rightnav={<CgMenuGridR  className="size-8 text-gray-500"/>} rightnav2= {<RiShoppingBag2Line className="size-8 text-gray-500"/>}
      rightnav3={<MdFavoriteBorder className="size-8 text-gray-500"/>}
      rightnav4={<BiSearchAlt className="size-8 text-gray-500"/>}/>
     </div>

     <div>
       <InnerContent />
     </div>
     </div>
      <div className="bg-[#000000] flex flex-row gap-10 ">
        
        <img src='/public/images/person10.jpg' alt="HeroImage" className="w-1/2 h-[1200px] object-cover gb-gray-400" />
      
        <div className="flex grid grid-cols-2 gap-4 p-10">
       <Hero2 WatchImage="watch1.png" Type="Men's Watch" WatchName="Classic Black" Price={199.99} /> 
       <Hero2 WatchImage="watch2.png" Type="Classic Gold" WatchName="Classic Black" Price={199.99} />
       <Hero2 WatchImage="watch3.png" Type="Irony " WatchName="Classic Black" Price={199.99} />
       <Hero2 WatchImage="watch4.png" Type="Men's Watch" WatchName="Classic Black" Price={199.99} />
       </div>

     </div>

     <div className="bg-[#000000] flex flex-rows gap-20 items-center justify-center py-10">

      <div className="bg-[url('/public/images/backgroundforwatch1.jpg')]">
      <Card Watch="watch7.png" 
            Title1="BIG SALE"
            Content="30%"
            Title2="Up to"
            
        />
        </div>

       <div className="bg-[url('/public/images/backgroundforwatch2.jpg')]">
        <Card Title1="BLACK"
            Content="Shop Now"
            Watch="watch6.png" 
            Title2=" EDITIONS"
        />
        </div>
     </div>

      <div className="bg-[#000000] flex flex-rows">
      
        <div className="flex grid grid-cols-2 gap-4 p-10 w-1/2">
       <Hero2 WatchImage="watch1.png" Type="Men's Watch" WatchName="Classic Black" Price={199.99} /> 
       <Hero2 WatchImage="watch2.png" Type="Classic Gold" WatchName="Classic Black" Price={199.99} />
       <Hero2 WatchImage="watch3.png" Type="Irony " WatchName="Classic Black" Price={199.99} />
       <Hero2 WatchImage="watch4.png" Type="Men's Watch" WatchName="Classic Black" Price={199.99} />
         </div>

       <img src='/public/images/person.jpg' alt="HeroImage" className="w-1/2 h-[1200px] object-cover p-0 m-0 bg-black-200" />
       
     </div>


     <div className="bg-[#000000]">
      <h1 className="flex items-center justify-center py-20 text-[32px] text-[#fbba72] font-bold">Our Collections</h1>
      <div  className="flex grid grid-cols-3 gap-5 px-[10%]">
      <Collection CollectionImage="watch01.jpg" Name="CHRONOMAT" />
      <Collection CollectionImage="watch02.jpg" Name="PROFISSIONAL" />
      <Collection CollectionImage="watch03.jpg" Name="NAVITIMER" />
      <Collection CollectionImage="watch04.jpg" Name="SUPEROCESIAN" />
      <Collection CollectionImage="watch05.jpg" Name="PREMIER" />
      <Collection CollectionImage="watch06.jpg" Name="AVIATOR" />
      </div>
     </div>


     <div className="bg-[#000000] flex grid grid-cols-3 gap-30 px-[10%] py-20">

      <div>
        <h1 className="text-2xl font-bold text-[#fbba72] pl-4 pb-10">Top Rated</h1>
        <div>
          <WatchRate WatchImage="watch1.png" WatchName="Avenger Automatic" Price={199.99} />
          <WatchRate WatchImage="watch2.png" WatchName="Classic Dover" Price={229.99} />
          <WatchRate WatchImage="watch4.png" WatchName="Classic Southampton" Price={200.99} />
          
        </div>
      </div>

       <div>
        <h1 className="text-2xl font-bold text-[#fbba72] pl-4 pb-10">Best Seller</h1>
        <div>
          <WatchRate WatchImage="watch1.png" WatchName="Avenger Automatic" Price={199.99} />
          <WatchRate WatchImage="watch2.png" WatchName="Classic Dover" Price={229.99} />
          <WatchRate WatchImage="watch4.png" WatchName="Classic Southampton" Price={200.99} />
          
        </div>
      </div>


       <div>
        <h1 className="text-2xl font-bold text-[#fbba72] pl-4 pb-10">On Sale</h1>

        <div>
          <WatchRate WatchImage="watch1.png" WatchName="Avenger Automatic" Price={199.99} />
          <WatchRate WatchImage="watch2.png" WatchName="Classic Dover" Price={229.99} />
          <WatchRate WatchImage="watch4.png" WatchName="Classic Southampton" Price={200.99} />
          
        </div>
      </div>
     </div>


      <div className="bg-[#000000] flex flex-rows gap-5 items-center justify-center py-10">
      <Card2 Watch="backimage3.jpg" Title1="Store Location" ButtonName="Find Store" />
      <Card2 Watch="backimage2.jpg" Title1="Custom Service" ButtonName="All woman watches" />
     </div>

     <div className="bg-[#000000] py-10 flex flex-rows gap-40 items-center justify-center ">
      <AiFillApple className="text-[50px] text-gray-400 transition-transform duration-300 hover:scale-110 cursor-pointer" />
      <AiFillAmazonCircle className="text-[50px] text-gray-400 transition-transform duration-300 hover:scale-110 cursor-pointer" />
      <AiOutlineBehanceSquare className="text-[50px] text-gray-400 transition-transform duration-300 hover:scale-110 cursor-pointer" />
      <AiFillCodeSandboxCircle className="text-[50px] text-gray-400 transition-transform duration-300 hover:scale-110 cursor-pointer" />
      <AiFillMediumSquare className="text-[50px] text-gray-400 transition-transform duration-300 hover:scale-110 cursor-pointer"/>
     

     </div>


     <div>
      <Footer />
     </div>


     </div>


    </>
  );
}

export default App
