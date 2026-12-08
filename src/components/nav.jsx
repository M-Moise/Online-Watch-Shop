import Nav2 from "./nav2";


function Nav(props){
    return(
        <div>
        <nav className="flex items-center justify-between flex-wrap pb-6 pl-3 pr-3 pt-4 pb-6 gap-4 text-[#F5F5F5]">
          <span className="text-gray-600 font-algerian text-5xl">{props.brandName}</span>

          <div className="flex items-center justify-center py-0">
        <Nav2
        items1={["HOME", "Hm1", "Hm2", "Hm3", "Hm4", "Hm5"]}
        items2={["SHOP", "SH1", "SH2", "SH3", "SH4", "SH5"]}
        items3={["ELEMENTS", "AB1", "AB2", "AB3", "AB4", "AB5"]}
        items4={["PAGES", "PG1", "PG2", "PG3", "PG4", "PG5"]}
        items5={["VENDORS", "BL1", "BL2", "BL3", "BL4", "BL5"]}
        />
        </div>

          
          <ul className="flex items-center justify-between flex-wrap gap-7">
            <li><a href="">{props.rightnav}</a></li>
            <li><a href="">{props.rightnav2}</a></li>
            <li><a href="">{props.rightnav3}</a></li>
            <li><a href="">{props.rightnav4}</a></li>
          </ul>
        </nav>
      </div>
    );
}

export default Nav