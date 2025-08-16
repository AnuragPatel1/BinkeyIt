import { useEffect, useState } from "react";
import { IoSearch } from "react-icons/io5";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { TypeAnimation } from 'react-type-animation';
import { FaArrowLeft } from "react-icons/fa6";
import useMobile from "../hooks/useMobile";


const Search = () => {
    const navigate = useNavigate()
    const location = useLocation()
    const [isSearchPage, setIsSearchPage] = useState(false); 
    const  [isMobile ] = useMobile()
    useEffect(()=>{
        const isSearch = location.pathname === "/search"
        setIsSearchPage(isSearch)
    },[location])

    const redirectToSearchPage = () => {
        navigate("/search")
    }

                                                           
  return (
    <div className='w-full min-w-[300px] mg:min-w-[420px] h-10 lg:h-12 rounded-lg border overflow-hidden flex items-center text-neutral-500 bg-slate-50 group focus-within:border-amber-400 '>
       
       <div>
             {
                 (isMobile && isSearchPage) ? (
                   <Link to={'/'} className=" flex justify-center items-center h-full p-2 m-1 cursor-pointer group-focus-within:text-amber-400 bg-white rounded-full shadow-md ">
                        <FaArrowLeft size={20} />
                    </Link>
                 ) : (
                    <Link to={'/search'} className=" flex justify-center items-center h-full p-3  cursor-pointer group-focus-within:text-amber-400">
                        <IoSearch size={22}/>
                    </Link>
                 )
             }      

       </div>

        <div className="w-full h-full">
            {
                !isSearchPage ? (
                    // not in search page
                     <div onClick = {redirectToSearchPage} className="w-full h-full flex items-center "> 
                            
                            <TypeAnimation
                                sequence={[
                                    // Same substring at the start will only be typed out once, initially
                                    'search "milk"',
                                    1000, // wait 1s before replacing "Mice" with "Hamsters"
                                    'search "bread"',
                                    1000,
                                    'search "biscuits"',
                                    1000,
                                    'search "sugar"',
                                    1000
                                ]}
                                wrapper="span"
                                speed={50}
                                // style={{ fontSize: '2em', display: 'inline-block' }}
                                repeat={Infinity}
                            />

                    </div>

                ):(
                    // in the search page
                    <div className="w-full h-full">
                        <input
                          type="text"
                          autoFocus
                          placeholder="Search for atta dal and more"
                          className="bg-transparent w-full outline-none h-full"
                        />
                    </div>
                )
            }
        </div>

       
    </div>
  )
}

export default Search