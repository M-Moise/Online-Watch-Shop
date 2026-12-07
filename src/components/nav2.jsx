
function Nav2(props){
    return(
        <div>
        <nav >
          <ul className="flex items-center justify-between flex-wrap gap-8">
            <li><a href="/">
            <select name="language" className="bg-[#121212] text-white">
              {props.items1.map((item1, index) => (
                <option key={index} value={item1.toLowerCase()}>{item1}</option>
              ))}
              
            </select>
            </a></li>
            <li><a href="/products">
            <select name = "currency" className="bg-[#121212] text-white">
              {props.items2.map((item2, index) => (
                <option key= {index} value= {item2.toLowerCase()}>{item2}</option>
              ))}
              
             
            </select>
            </a></li>

            <li><a href="/products">
            <select name = "currency" className="bg-[#121212] text-white">
              {props.items3.map((item3, index) => (
                <option key= {index} value= {item3.toLowerCase()}>{item3}</option>
              ))}
              
             
            </select>
            </a></li>

            <li><a href="/products">
            <select name = "currency" className="bg-[#121212] text-white">
              {props.items4.map((item4, index) => (
                <option key= {index} value= {item4.toLowerCase()}>{item4}</option>
              ))}

              
              
             
            </select>
            </a></li>

            <li><a href="/products">
            <select name = "currency" className="bg-[#121212] text-white">
              {props.items5.map((item5, index) => (
                <option key= {index} value= {item5.toLowerCase()}>{item5}</option>
              ))}
              
             
            </select>
            </a></li>
          </ul>
        </nav>
      </div>
    );
}

export default Nav2
    