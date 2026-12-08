import { LuCircleUser } from "react-icons/lu";

function TopNav(props){
    return(
        <div>
        <nav className="flex items-center justify-between flex-wrap pb-6 pl-3 pr-3 pt-4 pb-6 gap-4 text-gray-500">
          <span>{props.brandName}</span>

          <ul className="flex items-center justify-between flex-wrap gap-4 text-gray-500">
            <li><a href="/">
            <select name="language" className="bg-[#121212] text-gray-500">
              {props.items1.map((item1, index) => (
                <option key={index} value={item1.toLowerCase()}>{item1}</option>
              ))}
              
            </select>
            </a></li>
            <li><a href="/products">
            <select name = "currency" className="bg-[#121212] text-gray-600">
              {props.items2.map((item2, index) => (
                <option key= {index} value= {item2.toLowerCase()}>{item2}</option>
              ))}
              
             
            </select>
            
            </a></li>
            <LuCircleUser className="size-6 text-gray-500" />
            <li><a href="/about">{props.rightnav}</a></li>
            <li><a href="/about">{props.rightnav2}</a></li>
          </ul>
        </nav>
      </div>
    );
}

export default TopNav